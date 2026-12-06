import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { Linking } from 'react-native';

import type { DatabaseState } from '@/data/bootstrap';
import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';
import { addCalendarDays, startOfDay } from '@/domain/day';
import { TRIAL_DURATION_MS } from '@/domain/plan';
import { onboardingProgress } from '@/features/onboarding/onboardingProgress';
import { onboardingStatus } from '@/features/onboarding/onboardingStatus';
import { FakeMonitoringModule } from '@/monitoring';
import {
  FakeSubscriptionService,
  MANAGE_SUBSCRIPTIONS_URL,
  memoryFakeStorage,
  type FakeSubscriptionState,
} from '@/subscription';
import subscriptionTexts from '@/i18n/pt-BR/subscription.json';

// Tela de assinatura (spec 05, 5.5) e Perfil → Assinatura (5.6) sobre as rotas
// reais, com o serviço falso, um banco sql.js e um monitoramento falso novos a
// cada teste.
const mockDatabaseState = jest.fn<DatabaseState, []>(() => ({ status: 'ready' }));
let mockRepositories: Repositories;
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

function useService(state: FakeSubscriptionState | null = null) {
  mockService = new FakeSubscriptionService(memoryFakeStorage(state));
  return mockService;
}

/** Teste de 7 dias começado há `daysAgo` dias. */
function startTrial(daysAgo: number) {
  return mockRepositories.settings.startTrial(addCalendarDays(new Date(), -daysAgo));
}

const OWNED_ANNUAL: FakeSubscriptionState = {
  owned: { period: 'annual', purchasedAt: Date.now() },
  linked: true,
};

beforeEach(async () => {
  mockRepositories = createRepositories((await createTestDatabase()).db);
  mockMonitoring = new FakeMonitoringModule();
  onboardingStatus.setCompleted(true);
  onboardingProgress.connect({ load: () => null, save: () => undefined });
  useService();
  startTrial(2);
});
afterEach(() => jest.restoreAllMocks());

describe('tela de assinatura', () => {
  it('anual pré-selecionado, com o total por ano, o equivalente por mês e a economia', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    const annual = await screen.findByRole('radio', { name: /^Anual/ });
    expect(annual).toHaveAccessibleName(
      'Anual, R$ 129,90 por ano, Equivale a R$ 10,82 por mês, ' +
        'Economia de 45% sobre 12 meses do mensal (R$ 238,80)',
    );
    expect(annual).toBeChecked();
    const monthly = screen.getByRole('radio', { name: /^Mensal/ });
    expect(monthly).toHaveAccessibleName('Mensal, R$ 19,90 por mês');
    expect(monthly).not.toBeChecked();
    expect(screen.getByRole('button', { name: 'Assinar o plano anual' })).toBeOnTheScreen();
  });

  it('textos obrigatórios visíveis: renovação, periodicidade, cobrança e cancelamento', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    expect(
      await screen.findByText(
        'O plano anual custa R$ 129,90 por ano e renova automaticamente a cada 12 meses, até você cancelar.',
      ),
    ).toBeOnTheScreen();
    expect(screen.getByText(/cobrança é feita na sua conta do Google Play/)).toBeOnTheScreen();
    expect(screen.getByText(/Você pode cancelar quando quiser no Google Play/)).toBeOnTheScreen();
    // O app funciona sem assinar, e a tela fecha sem assinar.
    expect(screen.getByText(/continua disponível no plano gratuito/)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Agora não' })).toBeOnTheScreen();
  });

  it('escolher o mensal troca os textos e o botão', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await userEvent.setup().press(await screen.findByRole('radio', { name: /^Mensal/ }));
    expect(screen.getByRole('radio', { name: /^Mensal/ })).toBeChecked();
    expect(screen.getByRole('radio', { name: /^Anual/ })).not.toBeChecked();
    expect(
      screen.getByText(
        'O plano mensal custa R$ 19,90 por mês e renova automaticamente todo mês, até você cancelar.',
      ),
    ).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Assinar o plano mensal' })).toBeOnTheScreen();
  });

  it('compra concluída: confirmação e Premium ativo', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await press('Assinar o plano anual');
    expect(await screen.findByText('Pronto, o Premium está ativo')).toBeOnTheScreen();
    expect((await mockService.getPremium()).active).toBe(true);
  });

  it('compra cancelada pelo usuário: sem mensagem', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await screen.findByRole('radio', { name: /^Anual/ });
    mockService.setNextResult({ status: 'cancelled' });
    await press('Assinar o plano anual');
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Assinar o plano anual' })).toBeEnabled(),
    );
    expect(screen.queryByTestId('subscription-message')).toBeNull();
    expect((await mockService.getPremium()).active).toBe(false);
  });

  it('pagamento pendente: aviso, sem Premium', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await screen.findByRole('radio', { name: /^Anual/ });
    mockService.setNextResult({ status: 'pending' });
    await press('Assinar o plano anual');
    expect(
      await screen.findByText(
        'Pagamento pendente. O Premium é liberado assim que o Google Play confirmar.',
      ),
    ).toBeOnTheScreen();
  });

  it('erro da loja na compra: aviso de erro', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await screen.findByRole('radio', { name: /^Anual/ });
    mockService.setNextResult({ status: 'failed', reason: 'store' });
    await press('Assinar o plano anual');
    expect(
      await screen.findByText('O Google Play não conseguiu concluir. Tente de novo.'),
    ).toBeOnTheScreen();
  });

  it('sem internet ao carregar: aviso e "Tentar de novo" traz os planos', async () => {
    mockService.setNextResult({ status: 'failed', reason: 'network' });
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    expect(await screen.findByText('Sem conexão')).toBeOnTheScreen();
    expect(screen.queryByRole('radio', { name: /^Anual/ })).toBeNull();
    await press('Tentar de novo');
    expect(await screen.findByRole('radio', { name: /^Anual/ })).toBeOnTheScreen();
  });

  it('erro da loja ao carregar: aviso próprio', async () => {
    mockService.setNextResult({ status: 'failed', reason: 'store' });
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    expect(await screen.findByText('Não foi possível carregar os planos')).toBeOnTheScreen();
  });

  it('restaurar sem compra na conta: avisa', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await press('Restaurar compras');
    expect(
      await screen.findByText('Não encontramos uma assinatura nesta conta do Google Play.'),
    ).toBeOnTheScreen();
  });

  it('restaurar uma compra da conta: Premium de volta', async () => {
    useService({ ...OWNED_ANNUAL, linked: false });
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    await press('Restaurar compras');
    expect(
      await screen.findByText('Encontramos a sua assinatura: o Premium está ativo.'),
    ).toBeOnTheScreen();
    expect(await screen.findByText('Você já tem o Premium')).toBeOnTheScreen();
  });

  it('com o Premium ativo, não oferece os planos', async () => {
    useService(OWNED_ANNUAL);
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    expect(await screen.findByText('Você já tem o Premium')).toBeOnTheScreen();
    expect(screen.queryByRole('radio', { name: /^Anual/ })).toBeNull();
  });

  it('termos e privacidade sem endereço (até a Fase 7): "em preparação"', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/plans' });
    expect(await screen.findByText('Termos de uso: em preparação')).toBeOnTheScreen();
    expect(screen.getByText('Política de privacidade: em preparação')).toBeOnTheScreen();
  });
});

describe('textos da assinatura', () => {
  const values = (node: unknown): string[] =>
    typeof node === 'string' ? [node] : Object.values(node as object).flatMap(values);

  it('nenhuma promessa de detectar sites (D6)', () => {
    const texts = values(subscriptionTexts);
    expect(texts.length).toBeGreaterThan(20);
    expect(texts.filter((text) => /\bsites?\b|navega|domínio|endereço/i.test(text))).toEqual([]);
  });
});

describe('Perfil → Assinatura', () => {
  it('no teste: dias restantes, a data do fim e "Ver os planos"', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    expect(await screen.findByText('Teste do Premium')).toBeOnTheScreen();
    expect(screen.getByText(/^Termina em 5 dias, em \d+ de \w+ de \d{4}$/)).toBeOnTheScreen();
    expect(screen.getByText(/Nada é cobrado/)).toBeOnTheScreen();
    await press('Ver os planos');
    expect(await screen.findByRole('radio', { name: /^Anual/ })).toBeOnTheScreen();
  });

  it('último dia do teste: "Termina hoje"', async () => {
    mockRepositories = createRepositories((await createTestDatabase()).db);
    // Acaba daqui a 2 minutos, ou no fim de hoje, o que vier antes: ainda vale, e acaba hoje.
    const endOfToday = addCalendarDays(startOfDay(new Date()), 1).getTime() - 1;
    const endsAt = Math.min(Date.now() + 2 * 60 * 1000, endOfToday);
    mockRepositories.settings.startTrial(new Date(endsAt - TRIAL_DURATION_MS));
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    expect(await screen.findByText('Termina hoje')).toBeOnTheScreen();
  });

  it('no Premium: a próxima renovação, sem "Ver os planos"', async () => {
    useService(OWNED_ANNUAL);
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    expect(await screen.findByText('Premium')).toBeOnTheScreen();
    expect(screen.getByText(/^Renova em \d+ de \w+ de \d{4}$/)).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Ver os planos' })).toBeNull();
  });

  it('no gratuito, depois do teste', async () => {
    mockRepositories = createRepositories((await createTestDatabase()).db);
    startTrial(8);
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    expect(await screen.findByText('Gratuito')).toBeOnTheScreen();
    expect(
      screen.getByText('Check-in, botão de emergência e marcos até 7 dias.'),
    ).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Ver os planos' })).toBeOnTheScreen();
  });

  it('"Gerenciar assinatura" abre a área de assinaturas do Google Play', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    await press('Gerenciar assinatura');
    expect(openURL).toHaveBeenCalledWith(MANAGE_SUBSCRIPTIONS_URL);
    expect(MANAGE_SUBSCRIPTIONS_URL).toBe('https://play.google.com/store/account/subscriptions');
  });

  it('sem como abrir o Google Play: avisa', async () => {
    jest.spyOn(Linking, 'openURL').mockRejectedValue(new Error('sem app'));
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    await press('Gerenciar assinatura');
    expect(await screen.findByText('Não foi possível abrir o Google Play.')).toBeOnTheScreen();
  });

  it('restaurar daqui também', async () => {
    useService({ ...OWNED_ANNUAL, linked: false });
    await renderRouter(APP_DIR, { initialUrl: '/subscription' });
    await press('Restaurar compras');
    expect(
      await screen.findByText('Encontramos a sua assinatura: o Premium está ativo.'),
    ).toBeOnTheScreen();
    expect(await screen.findByText('Premium')).toBeOnTheScreen();
  });

  it('o item no Perfil mostra o plano e abre a tela', async () => {
    await renderRouter(APP_DIR, { initialUrl: '/profile' });
    await press('Assinatura, Teste do Premium');
    await waitFor(() => expect(screen).toHavePathname('/subscription'));
  });
});
