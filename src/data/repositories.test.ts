import { createOnboardingStatus } from '@/features/onboarding/onboardingStatus';

import { createRepositories, type Repositories } from './repositories';
import { createTestDatabase, query, type TestDatabase } from './testing';

const NOW = new Date('2026-11-02T12:00:00.000Z');
const LATER = new Date('2026-11-02T20:00:00.000Z');
const EARLIER = new Date('2026-11-01T23:00:00.000Z');

let database: TestDatabase;
let repositories: Repositories;
let clock: Date;

const count = (table: string) =>
  query(database.raw, `SELECT count(*) FROM ${table}`)[0]?.[0] as number;

beforeEach(async () => {
  database = await createTestDatabase();
  clock = NOW;
  repositories = createRepositories(database.db, () => clock);
});

describe('settings', () => {
  it('registra só as permissões pedidas e mantém as já registradas', () => {
    repositories.settings.markPermissionsGranted(['usageAccess']);
    repositories.settings.markPermissionsGranted(['overlay']);
    expect(repositories.settings.get()).toMatchObject({
      usageAccessGrantedOnce: true,
      notificationsGrantedOnce: false,
      overlayGrantedOnce: true,
    });
  });

  it('guarda e limpa o adiamento do aviso de proteção', () => {
    repositories.settings.setProtectionNoticeDismissedAt(NOW);
    expect(repositories.settings.get().protectionNoticeDismissedAt).toEqual(NOW);
    repositories.settings.setProtectionNoticeDismissedAt(null);
    expect(repositories.settings.get().protectionNoticeDismissedAt).toBeNull();
  });

  it('cria a linha com os valores padrão na primeira leitura', () => {
    expect(repositories.settings.get()).toEqual({
      id: 1,
      onboardingCompleted: false,
      ageConfirmedAt: null,
      proactiveNotificationDailyLimit: 6,
      createdAt: NOW,
      onboardingStep: null,
      checkInMinutes: 1260,
      usageAccessGrantedOnce: false,
      notificationsGrantedOnce: false,
      overlayGrantedOnce: false,
      protectionNoticeDismissedAt: null,
      milestonesCheckedOn: null,
      usageHistorySince: null,
      trialStartedAt: null,
      trialEndsAt: null,
      planTransitionSeenAt: null,
      premiumLastSeenAt: null,
    });
    repositories.settings.get();
    expect(count('settings')).toBe(1);
  });

  it('grava a flag do onboarding e a confirmação de idade', () => {
    repositories.settings.setOnboardingCompleted(true);
    repositories.settings.setAgeConfirmedAt(NOW);
    expect(repositories.settings.get()).toMatchObject({
      onboardingCompleted: true,
      ageConfirmedAt: NOW,
    });
  });

  it('grava e limpa a etapa do onboarding', () => {
    repositories.settings.setOnboardingStep('triggers');
    expect(repositories.settings.get().onboardingStep).toBe('triggers');
    repositories.settings.setOnboardingStep(null);
    expect(repositories.settings.get().onboardingStep).toBeNull();
  });

  it('grava o horário do check-in e recusa valor fora do dia', () => {
    repositories.settings.setCheckInMinutes(22 * 60 + 30);
    expect(repositories.settings.get().checkInMinutes).toBe(1350);
    expect(() => repositories.settings.setCheckInMinutes(1440)).toThrow(RangeError);
    expect(repositories.settings.get().checkInMinutes).toBe(1350);
  });
});

describe('teste de 7 dias (spec 05, 4.2)', () => {
  it('sem teste até começar', () => {
    expect(repositories.settings.getTrial()).toBeNull();
    expect(repositories.settings.get()).toMatchObject({
      trialStartedAt: null,
      trialEndsAt: null,
      planTransitionSeenAt: null,
      premiumLastSeenAt: null,
    });
  });

  it('começa agora e termina 7 × 24 horas depois', () => {
    const trial = repositories.settings.startTrial(NOW);
    const expected = { startedAt: NOW, endsAt: new Date('2026-11-09T12:00:00.000Z') };
    expect(trial).toEqual(expected);
    expect(repositories.settings.getTrial()).toEqual(expected);
  });

  it('começa uma vez só: um segundo começo não muda o teste guardado', () => {
    repositories.settings.startTrial(NOW);
    expect(repositories.settings.startTrial(LATER)).toEqual({
      startedAt: NOW,
      endsAt: new Date('2026-11-09T12:00:00.000Z'),
    });
    expect(repositories.settings.getTrial()?.startedAt).toEqual(NOW);
  });

  it('a ferramenta de teste troca o teste guardado', () => {
    repositories.settings.startTrial(NOW);
    const shorter = { startedAt: EARLIER, endsAt: LATER };
    repositories.settings.replaceTrial(shorter);
    expect(repositories.settings.getTrial()).toEqual(shorter);
  });

  it('Premium visto: no máximo uma gravação por dia (a primeira vez do dia)', () => {
    const morning = new Date(2027, 3, 10, 8, 0);
    repositories.settings.markPremiumSeen(morning);
    repositories.settings.markPremiumSeen(new Date(2027, 3, 10, 22, 0));
    expect(repositories.settings.get().premiumLastSeenAt).toEqual(morning);
    const next = new Date(2027, 3, 11, 7, 0);
    repositories.settings.markPremiumSeen(next);
    expect(repositories.settings.get().premiumLastSeenAt).toEqual(next);
  });

  it('marca a tela de transição como vista', () => {
    repositories.settings.markPlanTransitionSeen(LATER);
    expect(repositories.settings.get().planTransitionSeenAt).toEqual(LATER);
  });

  it('apagar os dados dá um novo teste (aceito, spec 05, 3)', () => {
    repositories.settings.startTrial(EARLIER);
    repositories.deleteAllData();
    expect(repositories.settings.getTrial()).toBeNull();
    expect(repositories.settings.startTrial(NOW).startedAt).toEqual(NOW);
  });
});

describe('compulsões', () => {
  it('adiciona e lista compulsões, com limite nulo na abstinência', () => {
    const abstinence = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    const moderation = repositories.compulsions.add({
      type: 'short_videos',
      startedAt: NOW,
      dailyLimitMinutes: 30,
    });
    expect(abstinence).toMatchObject({ status: 'active', dailyLimitMinutes: null });
    expect(repositories.compulsions.list().map((item) => item.id)).toEqual([
      abstinence.id,
      moderation.id,
    ]);
    repositories.compulsions.setStatus(moderation.id, 'paused');
    expect(repositories.compulsions.list()[1]?.status).toBe('paused');
  });

  it('não aceita a mesma compulsão duas vezes', () => {
    repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() => repositories.compulsions.add({ type: 'short_videos', startedAt: NOW })).toThrow();
  });

  it('mudança do limite pelo Perfil: aumentar guarda o de hoje; diminuir vale na hora', () => {
    const { id } = repositories.compulsions.add({
      type: 'short_videos',
      startedAt: NOW,
      dailyLimitMinutes: 45,
    });
    repositories.compulsions.changeDailyLimit(id, 60);
    expect(repositories.compulsions.list()[0]).toMatchObject({
      dailyLimitMinutes: 60,
      previousDailyLimitMinutes: 45,
      dailyLimitRaisedOn: '2026-11-02',
    });
    repositories.compulsions.changeDailyLimit(id, 30);
    expect(repositories.compulsions.list()[0]).toMatchObject({
      dailyLimitMinutes: 30,
      previousDailyLimitMinutes: null,
      dailyLimitRaisedOn: null,
    });
    expect(() => repositories.compulsions.changeDailyLimit(id, 4)).toThrow(RangeError);
  });

  it('o limite do onboarding (setDailyLimit) vale na hora e limpa um aumento pendente', () => {
    const { id } = repositories.compulsions.add({
      type: 'short_videos',
      startedAt: NOW,
      dailyLimitMinutes: 45,
    });
    repositories.compulsions.changeDailyLimit(id, 60);
    repositories.compulsions.setDailyLimit(id, 90);
    expect(repositories.compulsions.list()[0]).toMatchObject({
      dailyLimitMinutes: 90,
      previousDailyLimitMinutes: null,
      dailyLimitRaisedOn: null,
    });
  });

  it('limite diário: só na moderação e de 5 a 600 minutos', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.compulsions.setDailyLimit(id, 45);
    expect(repositories.compulsions.list()[0]?.dailyLimitMinutes).toBe(45);
    expect(() => repositories.compulsions.setDailyLimit(id, 4)).toThrow(RangeError);
    expect(() =>
      repositories.compulsions.add({ type: 'pornography', startedAt: NOW, dailyLimitMinutes: 30 }),
    ).toThrow('Limite diário só existe na moderação');
  });

  it('dias sem recair informados: só na abstinência, 0 ou de 1 a 3650', () => {
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    expect(adult.initialStreakDays).toBeNull();
    repositories.compulsions.setInitialStreakDays(adult.id, 12);
    expect(repositories.compulsions.list()[0]?.initialStreakDays).toBe(12);
    repositories.compulsions.setInitialStreakDays(adult.id, 0);
    expect(repositories.compulsions.list()[0]?.initialStreakDays).toBe(0);
    expect(() => repositories.compulsions.setInitialStreakDays(adult.id, 3651)).toThrow(RangeError);
    expect(() => repositories.compulsions.setInitialStreakDays(adult.id, -1)).toThrow(RangeError);
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() => repositories.compulsions.setInitialStreakDays(videos.id, 3)).toThrow(
      'Dias sem recair só existem na abstinência',
    );
  });

  it('muda o início (dia do "Começar")', () => {
    const { id } = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.compulsions.setStartedAt(id, LATER);
    expect(repositories.compulsions.list()[0]?.startedAt).toEqual(LATER);
  });
});

describe('pausa de compulsão (spec 05, 5.3)', () => {
  const add = () =>
    repositories.compulsions.add({ type: 'short_videos', startedAt: NOW, dailyLimitMinutes: 60 });
  const statusOf = (id: number) =>
    repositories.compulsions.list().find((item) => item.id === id)?.status;

  it('pausa: guarda o período e muda o estado; pausar de novo não abre outro', () => {
    const { id } = add();
    repositories.compulsions.pause(id, '2026-12-13');
    repositories.compulsions.pause(id, '2026-12-14');
    expect(statusOf(id)).toBe('paused');
    expect(repositories.compulsions.listPauses(id)).toEqual([
      { startDayKey: '2026-12-13', endDayKey: null },
    ]);
  });

  it('retoma: fecha o período no dia de hoje e volta a ativa; pausas novas abrem outro', () => {
    const { id } = add();
    repositories.compulsions.pause(id, '2026-12-13');
    repositories.compulsions.resume(id, '2026-12-20');
    expect(statusOf(id)).toBe('active');
    repositories.compulsions.pause(id, '2027-01-13');
    expect(repositories.compulsions.listPauses(id)).toEqual([
      { startDayKey: '2026-12-13', endDayKey: '2026-12-20' },
      { startDayKey: '2027-01-13', endDayKey: null },
    ]);
  });

  it('recusa dias inválidos', () => {
    const { id } = add();
    expect(() => repositories.compulsions.pause(id, '13/12/2026')).toThrow(RangeError);
    expect(() => repositories.compulsions.resume(id, '2026-02-30')).toThrow(RangeError);
  });

  it('apagar os dados apaga as pausas', () => {
    const { id } = add();
    repositories.compulsions.pause(id, '2026-12-13');
    repositories.deleteAllData();
    expect(repositories.compulsions.listPauses(id)).toEqual([]);
  });
});

describe('apps monitorados', () => {
  it('só guarda "consumo declarado" em app de risco', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    const shortVideo = repositories.monitoredApps.add({
      compulsionId: videos.id,
      packageName: 'com.example.clips',
      role: 'short_video',
      declaredConsumption: true,
    });
    const risk = repositories.monitoredApps.add({
      compulsionId: adult.id,
      packageName: 'com.example.forum',
      role: 'risk',
      declaredConsumption: true,
    });
    expect(shortVideo.declaredConsumption).toBeNull();
    expect(risk.declaredConsumption).toBe(true);
  });

  it('recusa um papel que não vale para a compulsão (isAppRoleAllowed)', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    expect(() =>
      repositories.monitoredApps.add({
        compulsionId: videos.id,
        packageName: 'com.example.forum',
        role: 'risk',
      }),
    ).toThrow('Papel do app não permitido para esta compulsão');
    expect(() =>
      repositories.monitoredApps.replaceForCompulsion(adult.id, [
        { packageName: 'com.example.clips', role: 'short_video' },
      ]),
    ).toThrow('Papel do app não permitido para esta compulsão');
    expect(count('monitored_apps')).toBe(0);
  });

  it('recusa app de compulsão que não existe', () => {
    expect(() =>
      repositories.monitoredApps.add({
        compulsionId: 999,
        packageName: 'com.example.clips',
        role: 'short_video',
      }),
    ).toThrow('Compulsão não encontrada');
  });

  it('o mesmo app pode estar nas duas compulsões', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.monitoredApps.add({
      compulsionId: videos.id,
      packageName: 'com.example.feed',
      role: 'short_video',
    });
    repositories.monitoredApps.add({
      compulsionId: adult.id,
      packageName: 'com.example.feed',
      role: 'risk',
      declaredConsumption: false,
    });
    expect(count('monitored_apps')).toBe(2);
  });

  it('troca a lista inteira; se um app falhar, a lista anterior fica', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.monitoredApps.replaceForCompulsion(id, [
      { packageName: 'com.example.clips', role: 'short_video' },
      { packageName: 'com.example.feed', role: 'short_video' },
    ]);
    repositories.monitoredApps.replaceForCompulsion(id, [
      { packageName: 'com.example.notes', role: 'short_video' },
    ]);
    expect(repositories.monitoredApps.listByCompulsion(id).map((app) => app.packageName)).toEqual([
      'com.example.notes',
    ]);

    expect(() =>
      repositories.monitoredApps.replaceForCompulsion(id, [
        { packageName: 'com.example.clips', role: 'short_video' },
        { packageName: 'com.example.clips', role: 'short_video' },
      ]),
    ).toThrow();
    expect(repositories.monitoredApps.listByCompulsion(id).map((app) => app.packageName)).toEqual([
      'com.example.notes',
    ]);
  });
});

describe('gatilhos', () => {
  it('valida o value pelo kind antes de gravar', () => {
    repositories.triggers.add({ kind: 'time', value: '23:30-01:00' });
    repositories.triggers.add({ kind: 'weekday', value: '6' });
    repositories.triggers.add({ kind: 'emotion', value: 'stress' });
    expect(() => repositories.triggers.add({ kind: 'time', value: '22:00' })).toThrow(RangeError);
    expect(() => repositories.triggers.add({ kind: 'weekday', value: 'saturday' })).toThrow(
      RangeError,
    );
    expect(count('triggers')).toBe(3);
  });

  it('troca todos de uma vez; se um falhar, os anteriores ficam', () => {
    repositories.triggers.replaceAll([{ kind: 'emotion', value: 'boredom' }]);
    const saved = repositories.triggers.replaceAll([
      { kind: 'time', value: '20:00-22:00' },
      { kind: 'weekday', value: '0' },
    ]);
    expect(repositories.triggers.list()).toEqual(saved);
    expect(() =>
      repositories.triggers.replaceAll([
        { kind: 'weekday', value: '1' },
        { kind: 'emotion', value: 'unknown' },
      ]),
    ).toThrow(RangeError);
    expect(repositories.triggers.list()).toEqual(saved);
  });

  it('apagar a compulsão apaga em cascata os apps e gatilhos dela', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.monitoredApps.add({
      compulsionId: id,
      packageName: 'com.example.clips',
      role: 'short_video',
    });
    repositories.triggers.add({ kind: 'time', value: '22:00-00:00', compulsionId: id });
    const global = repositories.triggers.add({ kind: 'emotion', value: 'boredom' });

    repositories.compulsions.remove(id);
    expect(repositories.monitoredApps.listByCompulsion(id)).toEqual([]);
    expect(repositories.triggers.list()).toEqual([global]);
  });
});

describe('motivação', () => {
  it('começa vazia e cada gravação substitui a anterior', () => {
    expect(repositories.motivation.get()).toBeNull();
    repositories.motivation.save('Primeira versão');
    const saved = repositories.motivation.save('Versão final');
    expect(repositories.motivation.get()).toEqual(saved);
    expect(count('motivation')).toBe(1);
  });
});

describe('check-in e recaída', () => {
  let adultId: number;
  const today = '2026-11-02';
  const yesterday = '2026-11-01';

  beforeEach(() => {
    adultId = repositories.compulsions.add({ type: 'pornography', startedAt: NOW }).id;
  });

  const checkIns = () =>
    repositories.checkIns
      .listByCompulsion(adultId)
      .map(({ dayKey, answer, source }) => ({ dayKey, answer, source }));
  const relapseDays = () =>
    repositories.relapses.listByCompulsion(adultId).map((relapse) => relapse.dayKey);

  it('"Sem recaída" grava só o check-in', () => {
    const checkIn = repositories.checkIns.answer({
      compulsionId: adultId,
      dayKey: today,
      answer: 'no_relapse',
    });
    expect(checkIn).toMatchObject({ answer: 'no_relapse', source: 'app', answeredAt: NOW });
    expect(relapseDays()).toEqual([]);
  });

  it('"Tive uma recaída" no check-in também grava a recaída', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'relapse' });
    expect(relapseDays()).toEqual([today]);
  });

  it('responder de novo no mesmo dia substitui, e a recaída acompanha', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'relapse' });
    clock = LATER;
    const replaced = repositories.checkIns.answer({
      compulsionId: adultId,
      dayKey: today,
      answer: 'no_relapse',
      source: 'notification',
    });
    expect(replaced.answeredAt).toEqual(LATER);
    expect(checkIns()).toEqual([{ dayKey: today, answer: 'no_relapse', source: 'notification' }]);
    expect(relapseDays()).toEqual([]);
  });

  it('"Registrar recaída" substitui um "Sem recaída" do mesmo dia', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'no_relapse' });
    clock = LATER;
    const relapse = repositories.relapses.record({ compulsionId: adultId, dayKey: today });
    expect(relapse.recordedAt).toEqual(LATER);
    expect(checkIns()).toEqual([{ dayKey: today, answer: 'relapse', source: 'app' }]);
  });

  it('recaída de ontem grava o check-in de ontem e não mexe no de hoje', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'no_relapse' });
    repositories.relapses.record({ compulsionId: adultId, dayKey: yesterday });
    expect(checkIns()).toEqual([
      { dayKey: yesterday, answer: 'relapse', source: 'app' },
      { dayKey: today, answer: 'no_relapse', source: 'app' },
    ]);
    expect(relapseDays()).toEqual([yesterday]);
  });

  it('desfazer apaga o check-in e a recaída do dia, pelos dois caminhos', () => {
    repositories.relapses.record({ compulsionId: adultId, dayKey: yesterday });
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'relapse' });

    repositories.relapses.undo({ compulsionId: adultId, dayKey: yesterday });
    expect(relapseDays()).toEqual([today]);
    repositories.checkIns.undo({ compulsionId: adultId, dayKey: today });
    expect(checkIns()).toEqual([]);
    expect(relapseDays()).toEqual([]);
  });

  it('ontem "Sem recaída" → recaída para ontem → desfazer: volta o "Sem recaída" original', () => {
    clock = EARLIER;
    repositories.checkIns.answer({
      compulsionId: adultId,
      dayKey: yesterday,
      answer: 'no_relapse',
      source: 'notification',
    });
    clock = NOW;
    repositories.relapses.record({ compulsionId: adultId, dayKey: yesterday });
    expect(repositories.checkIns.listByCompulsion(adultId)).toEqual([
      expect.objectContaining({
        dayKey: yesterday,
        answer: 'relapse',
        previousAnswer: 'no_relapse',
        previousSource: 'notification',
        previousAnsweredAt: EARLIER,
      }),
    ]);

    repositories.relapses.undo({ compulsionId: adultId, dayKey: yesterday });
    expect(repositories.checkIns.listByCompulsion(adultId)).toEqual([
      expect.objectContaining({
        dayKey: yesterday,
        answer: 'no_relapse',
        source: 'notification',
        answeredAt: EARLIER,
        previousAnswer: null,
        previousSource: null,
        previousAnsweredAt: null,
      }),
    ]);
    expect(relapseDays()).toEqual([]);
  });

  it('o mesmo vale para hoje: "Sem recaída", recaída e desfazer pelo check-in', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'no_relapse' });
    clock = LATER;
    repositories.relapses.record({ compulsionId: adultId, dayKey: today });
    repositories.checkIns.undo({ compulsionId: adultId, dayKey: today });
    expect(checkIns()).toEqual([{ dayKey: today, answer: 'no_relapse', source: 'app' }]);
    // Desfazer de novo apaga a resposta restaurada.
    repositories.checkIns.undo({ compulsionId: adultId, dayKey: today });
    expect(checkIns()).toEqual([]);
  });

  it('registrar a recaída duas vezes mantém a resposta guardada', () => {
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'no_relapse' });
    repositories.relapses.record({ compulsionId: adultId, dayKey: today });
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'relapse' });
    repositories.relapses.undo({ compulsionId: adultId, dayKey: today });
    expect(checkIns()).toEqual([{ dayKey: today, answer: 'no_relapse', source: 'app' }]);
  });

  it('"Sem recaída" por cima de uma recaída não guarda nada', () => {
    repositories.relapses.record({ compulsionId: adultId, dayKey: today });
    repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'no_relapse' });
    expect(repositories.checkIns.listByCompulsion(adultId)[0]?.previousAnswer).toBeNull();
    repositories.checkIns.undo({ compulsionId: adultId, dayKey: today });
    expect(checkIns()).toEqual([]);
  });

  it('resposta guardada pela metade é recusada no desfazer', () => {
    repositories.relapses.record({ compulsionId: adultId, dayKey: today });
    database.raw.run("UPDATE check_ins SET previous_answer = 'no_relapse'");
    expect(() => repositories.relapses.undo({ compulsionId: adultId, dayKey: today })).toThrow(
      'Resposta anterior do check-in incompleta',
    );
    expect(relapseDays()).toEqual([today]);
  });

  it('check-in e recaída só na abstinência, com dia válido', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() => repositories.relapses.record({ compulsionId: videos.id, dayKey: today })).toThrow(
      'Registro não se aplica à mecânica desta compulsão',
    );
    expect(() =>
      repositories.checkIns.answer({
        compulsionId: adultId,
        dayKey: '2026-02-30',
        answer: 'relapse',
      }),
    ).toThrow(RangeError);
    expect(count('check_ins')).toBe(0);
    expect(count('relapses')).toBe(0);
  });

  it('se a recaída falhar, o check-in do dia não fica gravado (transação)', () => {
    // O check-in é gravado antes da recaída; um gatilho SQL faz a recaída falhar.
    database.raw.run(
      "CREATE TRIGGER fail_relapse BEFORE INSERT ON relapses BEGIN SELECT RAISE(ABORT, 'falha simulada'); END;",
    );
    expect(() => repositories.relapses.record({ compulsionId: adultId, dayKey: today })).toThrow();
    expect(() =>
      repositories.checkIns.answer({ compulsionId: adultId, dayKey: today, answer: 'relapse' }),
    ).toThrow();
    expect(count('check_ins')).toBe(0);
    expect(count('relapses')).toBe(0);
  });
});

describe('estado do dia (moderação)', () => {
  it('reprova o dia e lista os dias reprovados', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.dayStates.markFailed({ compulsionId: id, dayKey: '2026-11-01' }, 'ignored_limit');
    repositories.dayStates.markFailed({ compulsionId: id, dayKey: '2026-10-30' }, 'third_continue');
    repositories.dayStates.markFailed({ compulsionId: id, dayKey: '2026-11-01' }, 'third_continue');
    expect(repositories.dayStates.listFailedDayKeys(id)).toEqual(['2026-10-30', '2026-11-01']);
    expect(repositories.dayStates.listByCompulsion(id)[1]).toEqual({
      compulsionId: id,
      dayKey: '2026-11-01',
      interruptions: 0,
      continues: 0,
      failed: true,
      failedReason: 'third_continue',
    });
  });

  it('zerar um dia não mexe nos outros', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.dayStates.markFailed({ compulsionId: id, dayKey: '2026-11-01' }, 'ignored_limit');
    repositories.dayStates.markFailed({ compulsionId: id, dayKey: '2026-10-30' }, 'third_continue');
    repositories.dayStates.clearDay('2026-11-01');
    expect(repositories.dayStates.listFailedDayKeys(id)).toEqual(['2026-10-30']);
    expect(() => repositories.dayStates.clearDay('ontem')).toThrow();
  });

  it('só na moderação', () => {
    const { id } = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    expect(() =>
      repositories.dayStates.markFailed(
        { compulsionId: id, dayKey: '2026-11-01' },
        'ignored_limit',
      ),
    ).toThrow('Registro não se aplica à mecânica desta compulsão');
  });
});

describe('sessões de emergência', () => {
  const later = new Date(NOW.getTime() + 60_000);

  it('abre sem resultado, com a origem e o horário', () => {
    const session = repositories.emergencySessions.start('notification');
    expect(session).toMatchObject({
      startedAt: NOW,
      endedAt: null,
      source: 'notification',
      outcome: null,
    });
  });

  it('encerra com o resultado e o horário', () => {
    const { id } = repositories.emergencySessions.start('home');
    clock = later;
    repositories.emergencySessions.finish(id, 'passed');
    expect(repositories.emergencySessions.list()).toEqual([
      expect.objectContaining({ id, endedAt: later, outcome: 'passed' }),
    ]);
  });

  it('uma sessão encerrada não muda de resultado', () => {
    const { id } = repositories.emergencySessions.start('home');
    repositories.emergencySessions.finish(id, 'passed');
    clock = later;
    repositories.emergencySessions.finish(id, 'abandoned');
    expect(repositories.emergencySessions.list()).toEqual([
      expect.objectContaining({ endedAt: NOW, outcome: 'passed' }),
    ]);
  });

  it('abrir outra encerra como abandonada a que ficou aberta', () => {
    const first = repositories.emergencySessions.start('home');
    clock = later;
    const second = repositories.emergencySessions.start('interruption');
    expect(repositories.emergencySessions.list()).toEqual([
      expect.objectContaining({ id: first.id, endedAt: later, outcome: 'abandoned' }),
      expect.objectContaining({ id: second.id, endedAt: null, outcome: null }),
    ]);
  });

  it('abandonOpen só mexe nas que ficaram abertas', () => {
    const finished = repositories.emergencySessions.start('home');
    repositories.emergencySessions.finish(finished.id, 'not_passed');
    const open = repositories.emergencySessions.start('home');
    clock = later;
    repositories.emergencySessions.abandonOpen();
    expect(repositories.emergencySessions.list()).toEqual([
      expect.objectContaining({ id: finished.id, endedAt: NOW, outcome: 'not_passed' }),
      expect.objectContaining({ id: open.id, endedAt: later, outcome: 'abandoned' }),
    ]);
  });
});

describe('catálogo de conteúdo', () => {
  const catalog = (contentVersion: number) => ({
    locale: 'pt-BR',
    formatVersion: 1,
    contentVersion,
    json: `{"contentVersion":${contentVersion}}`,
  });

  it('sem nada guardado, devolve nulo', () => {
    expect(repositories.contentCatalog.get('pt-BR')).toBeNull();
  });

  it('guarda um por idioma, com a hora da consulta; guardar de novo substitui', () => {
    repositories.contentCatalog.save(catalog(1));
    clock = LATER;
    repositories.contentCatalog.save(catalog(2));
    expect(count('content_catalog')).toBe(1);
    expect(repositories.contentCatalog.get('pt-BR')).toEqual({ ...catalog(2), fetchedAt: LATER });
  });

  it('touch muda só a hora da consulta; sem nada guardado, não cria nada', () => {
    repositories.contentCatalog.touch('pt-BR');
    expect(count('content_catalog')).toBe(0);
    repositories.contentCatalog.save(catalog(3));
    clock = LATER;
    repositories.contentCatalog.touch('pt-BR');
    expect(repositories.contentCatalog.get('pt-BR')).toEqual({ ...catalog(3), fetchedAt: LATER });
  });

  it('o banco recusa versões menores que 1', () => {
    expect(() => repositories.contentCatalog.save(catalog(0))).toThrow();
  });
});

describe('alcances de marco', () => {
  const reach = (milestoneDay: number, streakBaseDay = '2026-11-01', celebrated = false) => ({
    milestoneDay,
    streakBaseDay,
    reachedOn: `2026-11-${String(1 + milestoneDay).padStart(2, '0')}`,
    celebrated,
  });

  it('grava, lista por compulsão e por pendência, e marca como celebrado', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.milestoneReaches.addMany(id, [reach(1, undefined, true), reach(3), reach(7)]);
    expect(repositories.milestoneReaches.listByCompulsion(id)).toEqual([
      {
        id: 1,
        compulsionId: id,
        milestoneDay: 1,
        streakBaseDay: '2026-11-01',
        reachedOn: '2026-11-02',
        celebratedAt: NOW,
      },
      {
        id: 2,
        compulsionId: id,
        milestoneDay: 3,
        streakBaseDay: '2026-11-01',
        reachedOn: '2026-11-04',
        celebratedAt: null,
      },
      {
        id: 3,
        compulsionId: id,
        milestoneDay: 7,
        streakBaseDay: '2026-11-01',
        reachedOn: '2026-11-08',
        celebratedAt: null,
      },
    ]);
    expect(repositories.milestoneReaches.listPending().map((row) => row.id)).toEqual([2, 3]);

    clock = LATER;
    repositories.milestoneReaches.markCelebrated([1, 2]);
    const rows = repositories.milestoneReaches.listByCompulsion(id);
    // O já celebrado mantém a hora da primeira vez.
    expect(rows.map((row) => row.celebratedAt)).toEqual([NOW, LATER, null]);
  });

  it('o mesmo marco na mesma sequência não duplica; em outra sequência, sim', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.milestoneReaches.addMany(id, [reach(3)]);
    repositories.milestoneReaches.addMany(id, [reach(3, undefined, true), reach(3, '2026-11-02')]);
    expect(count('milestone_reaches')).toBe(2);
    expect(repositories.milestoneReaches.listByCompulsion(id)[0]?.celebratedAt).toBeNull();
  });

  it('listas vazias não gravam nada', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.milestoneReaches.addMany(id, []);
    repositories.milestoneReaches.markCelebrated([]);
    expect(count('milestone_reaches')).toBe(0);
  });

  it('recusa dia de marco ou chave de dia inválidos', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() => repositories.milestoneReaches.addMany(id, [reach(0)])).toThrow('Dia de marco');
    expect(() =>
      repositories.milestoneReaches.addMany(id, [{ ...reach(3), reachedOn: '2026-02-30' }]),
    ).toThrow('Dia inválido');
    expect(count('milestone_reaches')).toBe(0);
  });

  it('o banco também recusa o que escapa do repositório', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() =>
      database.raw.run(
        `INSERT INTO milestone_reaches (compulsion_id, milestone_day, streak_base_day, reached_on) VALUES (${id}, 3651, '2026-11-01', '2026-11-02')`,
      ),
    ).toThrow(/CHECK constraint failed/);
    expect(() =>
      database.raw.run(
        `INSERT INTO milestone_reaches (compulsion_id, milestone_day, streak_base_day, reached_on) VALUES (${id}, 3, 'ontem', '2026-11-02')`,
      ),
    ).toThrow(/CHECK constraint failed/);
  });

  it('remover a compulsão apaga os alcances dela', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.milestoneReaches.addMany(id, [reach(3)]);
    repositories.compulsions.remove(id);
    expect(count('milestone_reaches')).toBe(0);
  });

  it('guarda o dia da última conferência e recusa chave inválida', () => {
    repositories.settings.setMilestonesCheckedOn('2026-11-02');
    expect(repositories.settings.get().milestonesCheckedOn).toBe('2026-11-02');
    expect(() => repositories.settings.setMilestonesCheckedOn('hoje')).toThrow('Dia inválido');
  });
});

describe('histórico de uso', () => {
  const row = (compulsionId: number, hour: number, seconds: number, dayKey = '2026-11-01') => ({
    dayKey,
    hour,
    compulsionId,
    appPackage: 'com.example.clips',
    seconds,
  });

  it('importa numa gravação: substitui as linhas do dia e marca o dia com histórico', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.usageHistory.importDays(
      [id],
      [
        { dayKey: '2026-11-01', covered: true, rows: [row(id, 9, 600), row(id, 10, 60)] },
        { dayKey: '2026-10-20', covered: false, rows: [] },
      ],
    );
    repositories.usageHistory.importDays(
      [id],
      [{ dayKey: '2026-11-01', covered: true, rows: [row(id, 9, 300)] }],
    );
    expect(repositories.usageHistory.listByCompulsion(id)).toEqual([row(id, 9, 300)]);
    expect(repositories.usageHistory.listCoveredDayKeys()).toEqual(['2026-11-01']);
    expect(repositories.usageHistory.listByCompulsion(id, '2026-11-02')).toEqual([]);
  });

  it('só substitui as compulsões dadas', () => {
    const a = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const b = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.usageHistory.importDays(
      [a.id, b.id],
      [{ dayKey: '2026-11-01', covered: true, rows: [row(a.id, 9, 600), row(b.id, 9, 60)] }],
    );
    repositories.usageHistory.importDays(
      [a.id],
      [{ dayKey: '2026-11-01', covered: true, rows: [] }],
    );
    expect(repositories.usageHistory.listByCompulsion(a.id)).toEqual([]);
    expect(repositories.usageHistory.listByCompulsion(b.id)).toHaveLength(1);
  });

  it('recusa linha fora do dia ou da compulsão, e o banco recusa hora e segundos inválidos', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    expect(() =>
      repositories.usageHistory.importDays(
        [id],
        [{ dayKey: '2026-11-02', covered: true, rows: [row(id, 9, 600)] }],
      ),
    ).toThrow('Linha de uso fora');
    expect(() =>
      repositories.usageHistory.importDays(
        [id],
        [{ dayKey: '2026-11-01', covered: true, rows: [row(id, 24, 600)] }],
      ),
    ).toThrow(/CHECK constraint failed/);
    expect(() =>
      repositories.usageHistory.importDays(
        [id],
        [{ dayKey: '2026-11-01', covered: true, rows: [row(id, 9, 3601)] }],
      ),
    ).toThrow(/CHECK constraint failed/);
    expect(count('app_usage_hourly')).toBe(0);
  });

  it('remover a compulsão apaga o histórico dela', () => {
    const { id } = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    repositories.usageHistory.importDays(
      [id],
      [{ dayKey: '2026-11-01', covered: true, rows: [row(id, 9, 600)] }],
    );
    repositories.compulsions.remove(id);
    expect(count('app_usage_hourly')).toBe(0);
  });

  it('ponto de partida só na moderação e no intervalo; dia da primeira importação', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.compulsions.setBaseline(videos.id, 42, 'first_week');
    expect(repositories.compulsions.list()[0]).toMatchObject({
      baselineMinutesPerDay: 42,
      baselineSource: 'first_week',
    });
    expect(() => repositories.compulsions.setBaseline(adult.id, 42, 'first_week')).toThrow(
      'só existe na moderação',
    );
    expect(() => repositories.compulsions.setBaseline(videos.id, -1, 'first_week')).toThrow(
      RangeError,
    );
    repositories.settings.setUsageHistorySince('2026-11-02');
    expect(repositories.settings.get().usageHistorySince).toBe('2026-11-02');
  });
});

describe('deleteAllData', () => {
  it('apaga tudo, inclusive as tabelas da Fase 3, e as configurações voltam ao padrão', () => {
    const videos = repositories.compulsions.add({ type: 'short_videos', startedAt: NOW });
    const adult = repositories.compulsions.add({ type: 'pornography', startedAt: NOW });
    repositories.monitoredApps.add({
      compulsionId: videos.id,
      packageName: 'com.example.clips',
      role: 'short_video',
    });
    repositories.triggers.add({ kind: 'weekday', value: '6' });
    repositories.motivation.save('Texto');
    repositories.checkIns.answer({
      compulsionId: adult.id,
      dayKey: '2026-11-02',
      answer: 'relapse',
    });
    repositories.dayStates.markFailed(
      { compulsionId: videos.id, dayKey: '2026-11-01' },
      'ignored_limit',
    );
    repositories.settings.setOnboardingCompleted(true);
    repositories.settings.setOnboardingStep('summary');
    repositories.settings.setCheckInMinutes(600);
    repositories.settings.setMilestonesCheckedOn('2026-11-02');
    repositories.settings.startTrial(NOW);
    repositories.milestoneReaches.addMany(adult.id, [
      { milestoneDay: 1, streakBaseDay: '2026-11-01', reachedOn: '2026-11-02', celebrated: false },
    ]);
    repositories.usageHistory.importDays(
      [videos.id],
      [
        {
          dayKey: '2026-11-01',
          covered: true,
          rows: [
            {
              dayKey: '2026-11-01',
              hour: 9,
              compulsionId: videos.id,
              appPackage: 'a',
              seconds: 60,
            },
          ],
        },
      ],
    );

    repositories.deleteAllData();

    for (const table of [
      'user_compulsions',
      'monitored_apps',
      'triggers',
      'motivation',
      'check_ins',
      'relapses',
      'day_states',
      'milestone_reaches',
      'app_usage_hourly',
      'usage_history_days',
      'settings',
    ]) {
      expect(count(table)).toBe(0);
    }
    expect(repositories.settings.get()).toMatchObject({
      onboardingCompleted: false,
      onboardingStep: null,
      checkInMinutes: 1260,
      milestonesCheckedOn: null,
      usageHistorySince: null,
      trialStartedAt: null,
      trialEndsAt: null,
    });
  });
  it('mantém o catálogo de conteúdo, que é público (spec 04, 5.9)', () => {
    repositories.contentCatalog.save({
      locale: 'pt-BR',
      formatVersion: 1,
      contentVersion: 1,
      json: '{}',
    });
    repositories.deleteAllData();
    expect(count('content_catalog')).toBe(1);
  });
});

describe('flag do onboarding ligada ao banco', () => {
  it('carrega do banco ao conectar e grava a cada mudança', () => {
    repositories.settings.setOnboardingCompleted(true);
    const status = createOnboardingStatus();
    const listener = jest.fn();
    status.subscribe(listener);

    status.connect({
      load: () => repositories.settings.get().onboardingCompleted,
      save: (completed) => repositories.settings.setOnboardingCompleted(completed),
    });
    expect(status.isCompleted()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    status.setCompleted(false);
    expect(repositories.settings.get().onboardingCompleted).toBe(false);
  });

  it('se a gravação falhar, o estado (e a navegação) não muda', () => {
    const status = createOnboardingStatus();
    status.connect({
      load: () => false,
      save: () => {
        throw new Error('disco cheio');
      },
    });
    expect(() => status.setCompleted(true)).toThrow('disco cheio');
    expect(status.isCompleted()).toBe(false);
  });
});
