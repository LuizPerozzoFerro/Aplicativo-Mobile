import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen, waitFor, within } from 'expo-router/testing-library';
import { AppState } from 'react-native';

import type { DatabaseState } from '@/data/bootstrap';
import { dataChanges, observeRepositories } from '@/data/changes';
import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';
import { addCalendarDays, startOfDay, toDayKey } from '@/domain/day';
import { onboardingProgress } from '@/features/onboarding/onboardingProgress';
import { onboardingStatus } from '@/features/onboarding/onboardingStatus';
import { FakeMonitoringModule } from '@/monitoring';
import { FakeSubscriptionService, memoryFakeStorage } from '@/subscription';

// Fim do teste (spec 05, 5.3 e 5.4) sobre as rotas reais, com a conferência das
// abas de verdade: pausa dos vídeos curtos, tela de transição, card "Pausada",
// "ativar conteúdo adulto" e a retomada ao assinar. Serviço de assinatura
// falso, banco sql.js e monitoramento falso novos a cada teste.
const mockDatabaseState = jest.fn<DatabaseState, []>(() => ({ status: 'ready' }));
let mockRepositories: Repositories;
jest.mock('@/data/bootstrap', () => ({
  useDatabase: () => mockDatabaseState(),
  getRepositories: () => mockRepositories,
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
const expectPath = (path: string) => waitFor(() => expect(screen).toHavePathname(path));
const daysAgo = (days: number) => startOfDay(addCalendarDays(new Date(), -days));

/** Teste de 7 dias que terminou há 3 dias (sem assinatura: gratuito). */
function trialEndedThreeDaysAgo() {
  mockRepositories.settings.startTrial(addCalendarDays(new Date(), -10));
}

function addVideos(startedDaysAgo = 20) {
  return mockRepositories.compulsions.add({
    type: 'short_videos',
    startedAt: daysAgo(startedDaysAgo),
    dailyLimitMinutes: 60,
  }).id;
}

function addAdult(startedDaysAgo = 20) {
  const adult = mockRepositories.compulsions.add({
    type: 'pornography',
    startedAt: daysAgo(startedDaysAgo),
  });
  mockRepositories.compulsions.setInitialStreakDays(adult.id, 0);
  return adult.id;
}

beforeEach(async () => {
  mockRepositories = observeRepositories(
    createRepositories((await createTestDatabase()).db),
    dataChanges.notify,
  );
  mockMonitoring = new FakeMonitoringModule();
  mockService = new FakeSubscriptionService(memoryFakeStorage());
  onboardingStatus.setCompleted(true);
  mockRepositories.settings.setOnboardingCompleted(true);
  onboardingProgress.connect({ load: () => null, save: () => undefined });
  Object.defineProperty(AppState, 'currentState', { value: 'active', configurable: true });
});
afterEach(() => jest.restoreAllMocks());

describe('tela de transição (spec 05, 5.3)', () => {
  it('abre na primeira vez depois do fim, pausa os vídeos curtos e não volta', async () => {
    trialEndedThreeDaysAgo();
    const videos = addVideos();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });

    expect(await screen.findByTestId('transition-screen')).toBeOnTheScreen();
    expect(screen.getByText('Agora você está no plano gratuito')).toBeOnTheScreen();
    expect(screen.getByText(/a notificação permanente do Quedo sumiu/)).toBeOnTheScreen();
    expect(screen.getByText(/Os vídeos curtos ficam pausados/)).toBeOnTheScreen();
    // Tinha conteúdo adulto: os marcos até 7 dias continuam, e nada de "ativar".
    expect(screen.getByText('Os marcos e vídeos até 7 dias')).toBeOnTheScreen();
    expect(screen.queryByTestId('transition-activate-adult')).toBeNull();
    expect(mockRepositories.compulsions.listPauses(videos)).toEqual([
      { startDayKey: toDayKey(addCalendarDays(new Date(), -2)), endDayKey: null },
    ]);

    await press('Continuar no gratuito');
    expect(await screen.findByTestId('home-card-short_videos-paused')).toBeOnTheScreen();
    expect(screen.queryByTestId('transition-screen')).toBeNull();
    expect(mockRepositories.settings.get().planTransitionSeenAt).not.toBeNull();
  });

  it('"Ver os planos" abre a tela de assinatura', async () => {
    trialEndedThreeDaysAgo();
    addVideos();
    addAdult();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await screen.findByTestId('transition-screen');
    await press('Ver os planos');
    expect(await screen.findByTestId('plans-screen')).toBeOnTheScreen();
  });

  it('durante o teste, não abre', async () => {
    mockRepositories.settings.startTrial(addCalendarDays(new Date(), -2));
    addVideos();
    await renderRouter(APP_DIR, { initialUrl: '/' });
    expect(await screen.findByTestId('home-card-short_videos')).toBeOnTheScreen();
    expect(screen.queryByTestId('transition-screen')).toBeNull();
  });
});

describe('card "Pausada" no Início, Progresso e Estatísticas (spec 05, 5.3)', () => {
  it('mostra os dias guardados e "Ver os planos"', async () => {
    trialEndedThreeDaysAgo();
    addVideos(20);
    addAdult();
    mockRepositories.settings.markPlanTransitionSeen(new Date());
    await renderRouter(APP_DIR, { initialUrl: '/' });

    const card = within(await screen.findByTestId('home-card-short_videos-paused'));
    expect(card.getByText('Pausada')).toBeOnTheScreen();
    // Congelada no dia seguinte ao fim: há 20 dias, menos os 2 dias pausados (ontem e hoje).
    expect(card.getByText('18 dias guardados')).toBeOnTheScreen();
    await userEvent.setup().press(card.getByRole('button', { name: 'Ver os planos' }));
    expect(await screen.findByTestId('plans-screen')).toBeOnTheScreen();
  });

  it('Progresso e Estatísticas mostram "Pausada"', async () => {
    trialEndedThreeDaysAgo();
    addVideos();
    addAdult();
    mockRepositories.settings.markPlanTransitionSeen(new Date());
    await renderRouter(APP_DIR, { initialUrl: '/progress' });
    expect(await screen.findByTestId('progress-paused-short_videos')).toBeOnTheScreen();
    expect(screen.queryByTestId('progress-paused-pornography')).toBeNull();

    await userEvent.setup().press(await screen.findByRole('tab', { name: /Estatísticas/ }));
    expect(await screen.findByTestId('stats-paused')).toBeOnTheScreen();
  });
});

describe('quem só tinha vídeos curtos: ativar conteúdo adulto (spec 05, 5.3)', () => {
  it('a transição oferece ativar; o cadastro não pede apps de risco', async () => {
    trialEndedThreeDaysAgo();
    addVideos();
    await renderRouter(APP_DIR, { initialUrl: '/' });

    expect(await screen.findByTestId('transition-screen')).toBeOnTheScreen();
    expect(screen.getByText(/você pode acompanhar o conteúdo adulto/)).toBeOnTheScreen();
    // Os vídeos curtos ficam pausados e não há outra contagem: sem o item dos marcos.
    expect(screen.queryByText('Os marcos e vídeos até 7 dias')).toBeNull();
    expect(screen.getByText('O botão de emergência, completo')).toBeOnTheScreen();
    await press('Ativar conteúdo adulto');
    await expectPath('/edit/add-compulsion');
    expect(screen.queryByTestId('risk-apps')).toBeNull();
    expect(screen.getByTestId('add-motivation')).toBeOnTheScreen();
    expect(screen.getByTestId('add-triggers')).toBeOnTheScreen();

    await press('Salvar');
    await waitFor(() =>
      expect(mockRepositories.compulsions.list().map((item) => [item.type, item.status])).toEqual([
        ['short_videos', 'paused'],
        ['pornography', 'active'],
      ]),
    );
    const adult = mockRepositories.compulsions.list()[1];
    expect(mockRepositories.monitoredApps.listByCompulsion(adult?.id ?? -1)).toEqual([]);
  });
});

describe('ao assinar (spec 05, 5.4)', () => {
  it('os vídeos curtos voltam, e o dia de hoje já conta', async () => {
    trialEndedThreeDaysAgo();
    const videos = addVideos();
    addAdult();
    mockRepositories.settings.markPlanTransitionSeen(new Date());
    await renderRouter(APP_DIR, { initialUrl: '/' });
    await screen.findByTestId('home-card-short_videos-paused');

    await press('Ver os planos');
    await press('Assinar o plano anual');
    await press('Continuar');
    expect(await screen.findByTestId('home-card-short_videos')).toBeOnTheScreen();
    expect(mockRepositories.compulsions.listPauses(videos)).toEqual([
      {
        startDayKey: toDayKey(addCalendarDays(new Date(), -2)),
        endDayKey: toDayKey(new Date()),
      },
    ]);
  });
});
