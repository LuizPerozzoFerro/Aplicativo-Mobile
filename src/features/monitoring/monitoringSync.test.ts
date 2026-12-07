import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';
import { FakeMonitoringModule, type MonitoringTexts } from '@/monitoring';

import { createMonitoringSync } from './monitoringSync';

const NOW = new Date('2026-11-07T13:00:00.000Z');
const TEXTS: MonitoringTexts = {
  channels: { tracking: 'a', alerts: 'b', reminders: 'c' },
  ongoing: { title: 'd', text: 'e' },
  notifications: {
    public: { title: 'a', text: 'b' },
    emergencyAction: 'c',
    limit: { title: 'd', text: 'e' },
    riskApp: { title: 'd', text: 'e' },
    checkIn: { title: 'd', text: 'e', noRelapse: 'f', relapse: 'g' },
    preventive: {
      title: 'd',
      generic: 'e',
      withMotivation: 'f',
      byEmotion: {
        boredom: 'a',
        loneliness: 'b',
        stress: 'c',
        anxiety: 'd',
        tiredness: 'e',
        sadness: 'f',
      },
    },
    restart: { title: 'd', text: 'e' },
    milestone: { title: 'm', text: 'n' },
    trialWarning: { title: 'w', text: 'x' },
    trialEnded: { title: 'e', text: 'f' },
    protectionPaused: { title: 'd', text: 'e' },
  },
  interruption: {
    brand: 'a',
    title: 'b',
    phrases: ['c'],
    motivationLabel: 'd',
    emergency: 'e',
    home: 'f',
    continue: 'g',
    ignoreToday: 'h',
    endOfDayWarning: 'i',
  },
};

let repositories: Repositories;
let fake: FakeMonitoringModule;
let report: jest.Mock;
let premium: boolean;

beforeEach(async () => {
  const { db } = await createTestDatabase();
  repositories = createRepositories(db, () => NOW);
  fake = new FakeMonitoringModule({ now: () => NOW });
  report = jest.fn();
  premium = true;
});

const createSync = (target = fake, isForeground = () => true) =>
  createMonitoringSync({
    isForeground,
    repositories: () => repositories,
    catalog: () => ({
      formatVersion: 1,
      contentVersion: 1,
      updatedAt: '2026-11-22',
      compulsions: {},
    }),
    target: () => target,
    texts: () => TEXTS,
    links: () => ({
      permissions: 'quedo-dev://permission-status',
      emergencyFromNotification: 'quedo-dev://emergency?source=notification',
      emergencyFromInterruption: 'quedo-dev://emergency?source=interruption',
    }),
    now: () => NOW,
    premium: async () => premium,
    report,
  });

it('importa os eventos, confirma ao nativo e depois envia a configuração do banco atualizado', async () => {
  const { id } = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
  fake.simulateEvent({ type: 'check_in_answered', compulsionId: id, answer: 'no_relapse' });

  await createSync().sync();

  expect(repositories.checkIns.listByCompulsion(id)).toHaveLength(1);
  expect((await fake.getPendingEvents()).events).toEqual([]);
  // A configuração já vê o check-in importado.
  expect(fake.getLastConfig()?.compulsions).toEqual([
    expect.objectContaining({ id, checkInAnsweredDayKey: '2026-11-07' }),
  ]);
  expect(report).not.toHaveBeenCalled();
});

it('se a importação falhar, não confirma nada ao nativo', async () => {
  const { id } = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
  fake.simulateEvent({ type: 'check_in_answered', compulsionId: id, answer: 'relapse' });
  jest.spyOn(repositories.monitoringEvents, 'importEvents').mockImplementation(() => {
    throw new Error('banco indisponível');
  });

  await createSync().sync();

  expect((await fake.getPendingEvents()).events).toHaveLength(1);
  expect(fake.getLastConfig()).toBeNull();
  expect(report).toHaveBeenCalledWith('Monitoramento: falha ao sincronizar');
});

it('apaga do nativo também os eventos malformados e avisa só a contagem', async () => {
  const target = {
    getPendingEvents: jest.fn(async () => ({ events: [], invalidIds: ['x', 'y'] })),
    acknowledgeEvents: jest.fn(async () => undefined),
    configure: jest.fn(async () => undefined),
    getServiceStatus: jest.fn(async () => ({
      active: false,
      running: false,
      startRequestedAt: null,
      lastCheckAt: null,
    })),
    checkProtection: jest.fn(async () => undefined),
    reset: jest.fn(async () => undefined),
  };
  await createSync(target as unknown as FakeMonitoringModule).sync();
  expect(target.acknowledgeEvents).toHaveBeenCalledWith(['x', 'y']);
  expect(report).toHaveBeenCalledWith('Monitoramento: 0 evento(s) sem efeito e 2 malformado(s)');
});

it('sem eventos, não toca no banco nem confirma, mas envia a configuração', async () => {
  const importSpy = jest.spyOn(repositories.monitoringEvents, 'importEvents');
  const ackSpy = jest.spyOn(fake, 'acknowledgeEvents');
  await createSync().sync();
  expect(importSpy).not.toHaveBeenCalled();
  expect(ackSpy).not.toHaveBeenCalled();
  expect(fake.getLastConfig()).not.toBeNull();
});

it('pedidos durante uma rodada viram uma rodada a mais, nunca duas ao mesmo tempo', async () => {
  let inFlight = 0;
  let maxInFlight = 0;
  const configure = jest.spyOn(fake, 'configure').mockImplementation(async () => {
    inFlight += 1;
    maxInFlight = Math.max(maxInFlight, inFlight);
    await new Promise((resolve) => setTimeout(resolve, 5));
    inFlight -= 1;
  });
  const sync = createSync();
  await Promise.all([sync.sync(), sync.sync(), sync.sync()]);
  expect(maxInFlight).toBe(1);
  expect(configure).toHaveBeenCalledTimes(2);
});

describe('liga e desliga o serviço (spec 03, 5.7)', () => {
  const granted = () =>
    new FakeMonitoringModule({ now: () => NOW, permissions: { usageAccess: 'granted' } });

  function addRule() {
    const { id } = repositories.compulsions.add({
      type: 'short_videos',
      startedAt: NOW,
      dailyLimitMinutes: 60,
    });
    repositories.monitoredApps.replaceForCompulsion(id, [
      { packageName: 'com.instagram.android', role: 'short_video' },
    ]);
    return id;
  }

  it('liga com onboarding concluído, regra e permissão', async () => {
    const target = granted();
    addRule();
    repositories.settings.setOnboardingCompleted(true);
    await createSync(target).sync();
    expect(await target.getServiceStatus()).toMatchObject({ active: true, running: true });
  });

  it('não liga antes de concluir o onboarding', async () => {
    const target = granted();
    addRule();
    await createSync(target).sync();
    expect((await target.getServiceStatus()).active).toBe(false);
  });

  it('não liga sem regra de uso', async () => {
    const target = granted();
    repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.settings.setOnboardingCompleted(true);
    await createSync(target).sync();
    expect((await target.getServiceStatus()).active).toBe(false);
  });

  it('sem o acesso ao uso, não tenta ligar e não dá erro', async () => {
    addRule();
    repositories.settings.setOnboardingCompleted(true);
    const start = jest.spyOn(fake, 'startMonitoring');
    await createSync().sync();
    expect(start).not.toHaveBeenCalled();
    expect(report).not.toHaveBeenCalled();
  });

  it('com o app fora da tela, deixa para a próxima rodada', async () => {
    const target = granted();
    addRule();
    repositories.settings.setOnboardingCompleted(true);
    await createSync(target, () => false).sync();
    expect((await target.getServiceStatus()).active).toBe(false);
  });

  it('já rodando, não pede de novo', async () => {
    const target = granted();
    addRule();
    repositories.settings.setOnboardingCompleted(true);
    await target.startMonitoring();
    const start = jest.spyOn(target, 'startMonitoring');
    await createSync(target).sync();
    expect(start).not.toHaveBeenCalled();
  });

  it('serviço morto volta a ser ligado', async () => {
    const target = granted();
    addRule();
    repositories.settings.setOnboardingCompleted(true);
    await target.startMonitoring();
    target.simulateServiceStopped();
    await createSync(target).sync();
    expect((await target.getServiceStatus()).running).toBe(true);
  });

  it('desliga quando nenhuma regra precisa dele', async () => {
    const target = granted();
    const id = addRule();
    repositories.settings.setOnboardingCompleted(true);
    const sync = createSync(target);
    await sync.sync();
    repositories.compulsions.remove(id);
    await sync.sync();
    expect((await target.getServiceStatus()).active).toBe(false);
  });

  describe('plano (spec 05, 4.3 e 5.1)', () => {
    /** Teste terminado em 07/11, 09:59 local: às 10:00 (NOW) já é gratuito. */
    const endedTrial = () => repositories.settings.startTrial(new Date('2026-10-31T12:59:00.000Z'));

    it('no fim do teste sem Premium, desliga o serviço e envia o plano ao nativo', async () => {
      const target = granted();
      addRule();
      repositories.settings.setOnboardingCompleted(true);
      await target.startMonitoring();
      const trial = endedTrial();
      premium = false;
      await createSync(target).sync();
      expect((await target.getServiceStatus()).active).toBe(false);
      expect(target.getLastConfig()?.plan).toEqual({
        premium: false,
        trialEndsAt: trial.endsAt.getTime(),
        freeMilestoneMaxDay: 7,
      });
    });

    it('com o Premium, depois do fim do teste, liga', async () => {
      const target = granted();
      addRule();
      repositories.settings.setOnboardingCompleted(true);
      endedTrial();
      premium = true;
      await createSync(target).sync();
      expect(await target.getServiceStatus()).toMatchObject({ active: true, running: true });
    });

    it('durante o teste, sem Premium, liga', async () => {
      const target = granted();
      addRule();
      repositories.settings.setOnboardingCompleted(true);
      repositories.settings.startTrial(new Date('2026-11-05T13:00:00.000Z'));
      premium = false;
      await createSync(target).sync();
      expect(await target.getServiceStatus()).toMatchObject({ active: true, running: true });
    });
  });

  it('confere a proteção a cada rodada', async () => {
    const check = jest.spyOn(fake, 'checkProtection');
    await createSync().sync();
    expect(check).toHaveBeenCalledTimes(1);
  });
});
