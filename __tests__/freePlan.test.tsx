import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen, waitFor, within } from 'expo-router/testing-library';
import { AppState } from 'react-native';

import type { DatabaseState } from '@/data/bootstrap';
import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';
import { addCalendarDays, startOfDay, toDayKey } from '@/domain/day';
import { TRIAL_DURATION_MS } from '@/domain/plan';
import { onboardingProgress } from '@/features/onboarding/onboardingProgress';
import { onboardingStatus } from '@/features/onboarding/onboardingStatus';
import { FakeMonitoringModule } from '@/monitoring';
import {
  FakeSubscriptionService,
  memoryFakeStorage,
  type FakeSubscriptionState,
} from '@/subscription';

// Plano gratuito aplicado nas telas (spec 05, 5.1 e 5.2), sobre as rotas reais,
// com o serviço de assinatura falso, um banco sql.js e um monitoramento falso
// novos a cada teste. Cada teste escolhe o plano: o teste de 7 dias começa uma
// vez só.
const mockDatabaseState = jest.fn<DatabaseState, []>(() => ({ status: 'ready' }));
let mockRepositories: Repositories;
// O banco do teste, para gravar com outro relógio (sessões de emergência antigas).
let testDb: Awaited<ReturnType<typeof createTestDatabase>>['db'];
jest.mock('@/data/bootstrap', () => ({
  useDatabase: () => mockDatabaseState(),
  getRepositories: () => mockRepositories,
}));
jest.mock('@/features/milestones/useMilestoneCelebrations', () => ({
  useMilestoneCelebrations: () => undefined,
}));
let mockMonitoring: FakeMonitoringModule;
jest.mock('@/monitoring', () => ({
  ...jest.requireActual('@/monitoring'),
  getMonitoring: () => mockMonitoring,
}));
let mockService: FakeSubscriptionService;
jest.mock('@/subscription', () => ({
  ...jest.requireActual('@/subscription'),
  getSubscription: () => mockService,
}));

const APP_DIR = './app';
const press = async (name: string | RegExp) =>
  userEvent.setup().press(await screen.findByRole('button', { name }));

const OWNED_ANNUAL: FakeSubscriptionState = {
  owned: { period: 'annual', purchasedAt: Date.now() },
  linked: true,
};

/** Gratuito: o teste de 7 dias terminou há alguns dias, sem assinatura. */
function free() {
  mockRepositories.settings.startTrial(addCalendarDays(new Date(), -10));
}

/** Teste de 7 dias em andamento, começado há `daysAgo` dias. */
function trial(daysAgo = 2) {
  mockRepositories.settings.startTrial(addCalendarDays(new Date(), -daysAgo));
}

/** Conteúdo adulto começado há `daysAgo` dias, com um app de risco. */
function addAdult(daysAgo = 20) {
  const adult = mockRepositories.compulsions.add({
    type: 'pornography',
    startedAt: startOfDay(addCalendarDays(new Date(), -daysAgo)),
  });
  mockRepositories.monitoredApps.replaceForCompulsion(adult.id, [
    { packageName: 'com.twitter.android', role: 'risk', declaredConsumption: true },
  ]);
  return adult.id;
}

const dayKeyAgo = (days: number) => toDayKey(addCalendarDays(new Date(), -days));

beforeEach(async () => {
  testDb = (await createTestDatabase()).db;
  mockRepositories = createRepositories(testDb);
  mockMonitoring = new FakeMonitoringModule();
  mockService = new FakeSubscriptionService(memoryFakeStorage());
  onboardingStatus.setCompleted(true);
  mockRepositories.settings.setOnboardingCompleted(true);
  onboardingProgress.connect({ load: () => null, save: () => undefined });
  Object.defineProperty(AppState, 'currentState', { value: 'active', configurable: true });
});
afterEach(() => jest.restoreAllMocks());

describe('dias restantes do teste no Início (spec 05, 5.2)', () => {
  it('no dia do onboarding: 7 dias, e abre Perfil → Assinatura', async () => {
    trial(0);
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByText('Teste do Premium: 7 dias')).toBeOnTheScreen();
    await press('Teste do Premium: 7 dias');
    expect(await screen.findByTestId('subscription-status')).toBeOnTheScreen();
  });

  it('no meio do teste, conta por dia do calendário', async () => {
    trial(6);
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByText('Teste do Premium: 1 dia')).toBeOnTheScreen();
  });

  it('no último dia: "termina hoje"', async () => {
    // Acaba daqui a 2 minutos, ou no fim de hoje, o que vier antes.
    const endOfToday = addCalendarDays(startOfDay(new Date()), 1).getTime() - 1;
    const endsAt = Math.min(Date.now() + 2 * 60 * 1000, endOfToday);
    mockRepositories.settings.startTrial(new Date(endsAt - TRIAL_DURATION_MS));
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByText('Teste do Premium: termina hoje')).toBeOnTheScreen();
  });

  it('no gratuito e no Premium, nada', async () => {
    free();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByTestId('home-emergency')).toBeOnTheScreen();
    expect(screen.queryByTestId('home-trial')).toBeNull();
  });

  it('com o Premium durante o teste, nada', async () => {
    trial(2);
    mockService = new FakeSubscriptionService(memoryFakeStorage(OWNED_ANNUAL));
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await waitFor(() => expect(screen.queryByTestId('home-trial')).toBeNull());
    expect(screen.getByTestId('home-emergency')).toBeOnTheScreen();
  });
});

describe('monitoramento no gratuito (spec 05, 5.1)', () => {
  it('desliga o serviço e envia ao nativo o plano, sem regras de uso', async () => {
    mockMonitoring = new FakeMonitoringModule({ permissions: { usageAccess: 'granted' } });
    free();
    addAdult();
    await mockMonitoring.startMonitoring();
    const stop = jest.spyOn(mockMonitoring, 'stopMonitoring');
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await waitFor(() => expect(stop).toHaveBeenCalled());
    expect(mockMonitoring.getLastConfig()?.riskAppRules).toEqual([]);
    expect(mockMonitoring.getLastConfig()?.plan.premium).toBe(false);
  });

  it('sem o acesso ao uso, não mostra aviso de proteção (as notificações continuam valendo)', async () => {
    mockMonitoring = new FakeMonitoringModule({ permissions: { notifications: 'granted' } });
    free();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await waitFor(() => expect(mockMonitoring.getLastConfig()?.plan.premium).toBe(false));
    expect(screen.queryByTestId('home-protection')).toBeNull();
  });

  it('no teste, o mesmo app de risco pede o acompanhamento', async () => {
    mockMonitoring = new FakeMonitoringModule({ permissions: { notifications: 'granted' } });
    trial(2);
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByTestId('home-protection')).toBeOnTheScreen();
  });

  it('ao assinar, a configuração volta com as regras de uso', async () => {
    free();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await waitFor(() => expect(mockMonitoring.getLastConfig()?.plan.premium).toBe(false));
    await mockService.purchase('annual');
    await waitFor(() => expect(mockMonitoring.getLastConfig()?.plan.premium).toBe(true));
    expect(mockMonitoring.getLastConfig()?.riskAppRules).toHaveLength(1);
  });
});

describe('marcos no gratuito (spec 05, 5.1)', () => {
  it('acima de 7 dias, mesmo alcançado: título, "Disponível no Premium" e os planos', async () => {
    free();
    addAdult(20);
    await renderRouter(APP_DIR, { initialUrl: '/milestone?compulsion=pornography&day=14' });
    const lock = within(await screen.findByTestId('milestone-premium-lock'));
    expect(lock.getByText('Disponível no Premium')).toBeOnTheScreen();
    expect(screen.queryByTestId('milestone-video')).toBeNull();
    expect(screen.queryByTestId('milestone-watch')).toBeNull();
    await press('Ver os planos');
    expect(await screen.findByTestId('plans-screen')).toBeOnTheScreen();
  });

  it('até 7 dias, aberto', async () => {
    free();
    addAdult(20);
    await renderRouter(APP_DIR, { initialUrl: '/milestone?compulsion=pornography&day=7' });
    expect(await screen.findByTestId('milestone-detail')).toBeOnTheScreen();
    expect(screen.getByTestId('milestone-watch')).toBeOnTheScreen();
  });

  it('no teste, todos abertos', async () => {
    trial(2);
    addAdult(20);
    await renderRouter(APP_DIR, { initialUrl: '/milestone?compulsion=pornography&day=14' });
    expect(await screen.findByTestId('milestone-detail')).toBeOnTheScreen();
    expect(screen.queryByTestId('milestone-premium-lock')).toBeNull();
  });

  it('na aba Progresso, os acima de 7 dias dizem "disponível no Premium"', async () => {
    free();
    addAdult(20);
    await renderRouter(APP_DIR, { initialUrl: '/progress' });
    expect(await screen.findByTestId('progress-milestone-14')).toHaveTextContent(
      /Alcançado · disponível no Premium/,
    );
    expect(screen.getByTestId('progress-milestone-7')).not.toHaveTextContent(/Premium/);
  });
});

describe('estatísticas no gratuito (spec 05, 5.1)', () => {
  function history(adult: number) {
    // Fora da janela de 7 dias (hoje e os 6 anteriores) e dentro dela.
    mockRepositories.checkIns.answer({
      compulsionId: adult,
      dayKey: dayKeyAgo(9),
      answer: 'no_relapse',
    });
    mockRepositories.relapses.record({ compulsionId: adult, dayKey: dayKeyAgo(8) });
    mockRepositories.checkIns.answer({
      compulsionId: adult,
      dayKey: dayKeyAgo(2),
      answer: 'no_relapse',
    });
  }

  it('check-ins e recaídas dos últimos 7 dias, sem o cartão dos apps de risco nem o histórico', async () => {
    free();
    history(addAdult(20));
    await renderRouter(APP_DIR, { initialUrl: '/stats' });
    expect(await screen.findByTestId('stats-free-window')).toBeOnTheScreen();
    const streaks = within(screen.getByTestId('stats-streaks'));
    // A recaída de 8 dias atrás fica fora da janela: o texto vazio fala da janela.
    expect(streaks.getByText('Nenhuma recaída nos últimos 7 dias')).toBeOnTheScreen();
    expect(streaks.getByText(/^Atual: /)).toBeOnTheScreen();
    expect(streaks.getByText(/^Maior: /)).toBeOnTheScreen();
    expect(streaks.queryByText('Histórico')).toBeNull();
    expect(
      within(screen.getByTestId('stats-check-ins')).getByText('1 check-in respondido'),
    ).toBeOnTheScreen();
    expect(screen.queryByTestId('stats-risk-apps')).toBeNull();
  });

  it('sem nada na janela: os textos vazios falam dos últimos 7 dias', async () => {
    free();
    const adult = addAdult(20);
    // Tudo fora da janela: check-in, recaída, emergência e vitória de 9 dias atrás.
    mockRepositories.checkIns.answer({
      compulsionId: adult,
      dayKey: dayKeyAgo(9),
      answer: 'no_relapse',
    });
    mockRepositories.relapses.record({ compulsionId: adult, dayKey: dayKeyAgo(8) });
    const old = createRepositories(testDb, () => addCalendarDays(new Date(), -9));
    const session = old.emergencySessions.start('home');
    old.emergencySessions.finish(session.id, 'passed');
    await renderRouter(APP_DIR, { initialUrl: '/stats' });
    const streaks = within(await screen.findByTestId('stats-streaks'));
    expect(streaks.getByText('Nenhuma recaída nos últimos 7 dias')).toBeOnTheScreen();
    expect(
      within(screen.getByTestId('stats-check-ins')).getByText('Nenhum check-in nos últimos 7 dias'),
    ).toBeOnTheScreen();
    const general = within(screen.getByTestId('stats-general'));
    expect(
      general.getByText('O botão de emergência não foi usado nos últimos 7 dias'),
    ).toBeOnTheScreen();
    expect(general.getByText('Nenhuma vitória nos últimos 7 dias')).toBeOnTheScreen();
    expect(screen.queryByText(/ainda/)).toBeNull();
  });

  it('no teste, todo o histórico', async () => {
    trial(2);
    history(addAdult(20));
    await renderRouter(APP_DIR, { initialUrl: '/stats' });
    const streaks = within(await screen.findByTestId('stats-streaks'));
    expect(streaks.getByText('1 recaída registrada')).toBeOnTheScreen();
    expect(streaks.getByText('Histórico')).toBeOnTheScreen();
    // A recaída substitui o check-in do dia dela: três dias respondidos.
    expect(
      within(screen.getByTestId('stats-check-ins')).getByText('3 check-ins respondidos'),
    ).toBeOnTheScreen();
    expect(screen.getByTestId('stats-risk-apps')).toBeOnTheScreen();
    expect(screen.queryByTestId('stats-free-window')).toBeNull();
  });
});

describe('Perfil no gratuito (spec 05, 5.1)', () => {
  it('apps de risco abre os planos; gatilhos e motivação continuam', async () => {
    free();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/profile' });
    const riskApps = await screen.findByTestId('profile-risk-apps');
    expect(riskApps).toHaveTextContent(/Disponível no Premium/);
    await userEvent.setup().press(riskApps);
    expect(await screen.findByTestId('plans-screen')).toBeOnTheScreen();
  });

  it('adicionar vídeos curtos abre os planos', async () => {
    free();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/edit/compulsions' });
    const card = within(await screen.findByTestId('profile-compulsion-short_videos'));
    expect(card.getByText('Disponível no Premium')).toBeOnTheScreen();
    expect(card.queryByRole('button', { name: 'Adicionar' })).toBeNull();
    await press('Ver os planos');
    expect(await screen.findByTestId('plans-screen')).toBeOnTheScreen();
  });

  it('no teste, apps de risco abre a edição', async () => {
    trial(2);
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/profile' });
    const riskApps = await screen.findByTestId('profile-risk-apps');
    expect(riskApps).not.toHaveTextContent(/Premium/);
  });
});
