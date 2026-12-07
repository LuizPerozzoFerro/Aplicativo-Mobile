import { act, fireEvent, renderRouter, screen } from 'expo-router/testing-library';
import '@/i18n';

import DevMonitoringScreen from '../app/dev-monitoring';
import type { Environment } from '@/config/variant';
import { toDayKey } from '@/domain/day';
import { createTrial, type Trial } from '@/domain/plan';
import type {
  NativeMomentStatus,
  NativeNotificationStatus,
  NativeServiceStatus,
  QuedoMonitoringNativeModule,
} from '../modules/monitoring-android';

const mockVariant = { environment: 'development' as Environment };
jest.mock('@/config/variant', () => ({
  get variant() {
    return {
      environment: mockVariant.environment,
      features: { domainMonitoring: false },
      contentBaseUrl: null,
      revenueCatApiKey: null,
      termsUrl: null,
      privacyPolicyUrl: null,
    };
  },
}));

const mockNative: { current: QuedoMonitoringNativeModule | null } = { current: null };
jest.mock('../modules/monitoring-android', () => ({
  ...jest.requireActual('../modules/monitoring-android'),
  getQuedoMonitoring: () => mockNative.current,
}));

const STOPPED: NativeServiceStatus = {
  active: false,
  running: false,
  serviceStarts: 0,
  serviceStartedAt: null,
  startRequestedAt: null,
  checks: 0,
  lastCheckAt: null,
  lastBootAt: null,
  lastBootResult: null,
  pendingEvents: 0,
};

function permissionRequired() {
  return Object.assign(new Error('Usage access is required'), {
    code: 'ERR_PERMISSION_REQUIRED',
  });
}

function fakeNative(usageAccess: boolean): jest.Mocked<QuedoMonitoringNativeModule> {
  let service = STOPPED;
  return {
    getPermissionStatus: jest.fn(() => ({
      usageAccess: usageAccess ? ('granted' as const) : ('denied' as const),
      notifications: 'granted' as const,
      overlay: 'denied' as const,
    })),
    openUsageAccessSettings: jest.fn(async () => true),
    openOverlaySettings: jest.fn(async () => true),
    openNotificationSettings: jest.fn(async () => true),
    listTargets: jest.fn(async () => [
      { id: 'com.instagram.android', label: 'Instagram' },
      { id: 'com.example.notes', label: 'Notas' },
    ]),
    getUsageHistory: jest.fn(async (_fromDayKey: string) =>
      JSON.stringify({ today: '2026-11-25', days: [] }),
    ),
    getUsageToday: jest.fn(async () => {
      if (!usageAccess) throw permissionRequired();
      return [
        { targetId: 'com.example.notes', milliseconds: 3 * 60_000 },
        { targetId: 'com.instagram.android', milliseconds: 12 * 60_000 },
      ];
    }),
    startMonitoring: jest.fn(async () => {
      if (!usageAccess) throw permissionRequired();
      service = { ...STOPPED, active: true, running: true, serviceStarts: 1, checks: 4 };
    }),
    stopMonitoring: jest.fn(async () => {
      service = { ...service, active: false, running: false };
    }),
    getServiceStatus: jest.fn(() => service),
    checkProtection: jest.fn(async () => undefined),
    configure: jest.fn(async (_json: string) => undefined),
    getConfig: jest.fn(() => config),
    getMomentStatus: jest.fn(() => JSON.stringify(moment)),
    getNotificationStatus: jest.fn(() => JSON.stringify(notifications)),
    debugFireNotification: jest.fn(
      (_kind: Parameters<QuedoMonitoringNativeModule['debugFireNotification']>[0]) => undefined,
    ),
    debugResetToday: jest.fn(() => undefined),
    debugShowInterruption: jest.fn(() => true),
    debugStopService: jest.fn(() => undefined),
    setTestLimit: jest.fn((minutes: number | null) => {
      moment = { ...moment, testLimitMinutes: minutes };
    }),
    getPendingEvents: jest.fn(async () => '[]'),
    acknowledgeEvents: jest.fn(async (_ids: string[]) => undefined),
    reset: jest.fn(async () => undefined),
  };
}

let config: string | null = null;

const NO_MOMENT: NativeMomentStatus = {
  rules: { dayKey: null, compulsions: {} },
  usage: {},
  foreground: null,
  lastShow: null,
  testLimitMinutes: null,
};
let moment = NO_MOMENT;

const notifications: NativeNotificationStatus = {
  nextWake: null,
  state: { proactiveSent: 2, checkInSent: false, restartSent: false, restartWaiting: true },
};

const mockTrial: { current: Trial | null } = { current: null };
const mockClearDay = jest.fn((_dayKey: string) => undefined);
jest.mock('@/data/bootstrap', () => ({
  getRepositories: () => ({
    dayStates: { clearDay: mockClearDay },
    contentCatalog: { get: () => null },
    usageHistory: { listCoveredDayKeys: () => [], listByCompulsion: () => [] },
    compulsions: { list: () => [] },
    settings: {
      get: () => ({ usageHistorySince: null }),
      getTrial: () => mockTrial.current,
      replaceTrial: (trial: Trial) => {
        mockTrial.current = trial;
      },
    },
  }),
}));

// O teste original guardado pelo "Encurtar o teste", em memória.
const mockStoredTrial: { current: Trial | null } = { current: null };
jest.mock('@/features/plan/trialTestStore', () => ({
  trialTestStore: {
    read: () => mockStoredTrial.current,
    save: (trial: Trial) => {
      mockStoredTrial.current = trial;
    },
    clear: () => {
      mockStoredTrial.current = null;
    },
  },
}));

// A simulação de streak tem teste próprio (streakSimulation.test.tsx).
jest.mock('@/features/milestones/simulationStore', () => ({
  simulationStore: { read: () => null, save: jest.fn(), clear: jest.fn() },
}));

const mockSync = jest.fn(async () => undefined);
jest.mock('@/features/monitoring/useMonitoringSync', () => ({
  getAppMonitoringSync: () => ({ sync: mockSync }),
}));

const renderScreen = () =>
  renderRouter(
    { index: () => null, 'dev-monitoring': DevMonitoringScreen },
    { initialUrl: '/dev-monitoring' },
  );

afterEach(() => {
  mockVariant.environment = 'development';
  mockNative.current = null;
  config = null;
  moment = NO_MOMENT;
  mockSync.mockReset();
  mockClearDay.mockReset();
});

it('sem o módulo nativo (fora do Android), avisa', async () => {
  await renderScreen();
  expect(screen.getByText('O módulo nativo não está neste build.')).toBeOnTheScreen();
});

it('mostra permissões, serviço, apps sugeridos e o uso de hoje, do maior para o menor', async () => {
  mockNative.current = fakeNative(true);
  await renderScreen();

  expect(await screen.findByText('Acesso ao uso: permitido')).toBeOnTheScreen();
  expect(screen.getByText('Aparecer sobre outros apps: negado')).toBeOnTheScreen();
  expect(screen.getByText('Ligado: não')).toBeOnTheScreen();
  expect(screen.getByText('Verificações: 0 (última: nunca)')).toBeOnTheScreen();
  expect(screen.getByText('Instagram: instalado')).toBeOnTheScreen();
  expect(screen.getByText('com.kwai.video: não instalado')).toBeOnTheScreen();

  const rows = screen.getAllByText(/: \d+ min$/).map((node) => node.props.children);
  expect(rows).toEqual(['Instagram: 12 min', 'Notas: 3 min']);
});

it('liga e desliga o serviço', async () => {
  const native = fakeNative(true);
  mockNative.current = native;
  await renderScreen();
  await screen.findByText('Ligado: não');

  await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Ligar o serviço' })));
  expect(native.startMonitoring).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Ligado: sim')).toBeOnTheScreen();
  expect(screen.getByText('Verificações: 4 (última: nunca)')).toBeOnTheScreen();

  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Desligar o serviço' })),
  );
  expect(native.stopMonitoring).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Ligado: não')).toBeOnTheScreen();
});

it('sem o acesso ao uso, não liga o serviço e explica', async () => {
  const native = fakeNative(false);
  mockNative.current = native;
  await renderScreen();

  expect(await screen.findByText('Sem acesso ao uso.')).toBeOnTheScreen();
  await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Ligar o serviço' })));
  expect(screen.getByText('Conceda o acesso ao uso antes de ligar o serviço.')).toBeOnTheScreen();
  expect(screen.getByText('Ligado: não')).toBeOnTheScreen();
});

it('abre a tela certa dos Ajustes', async () => {
  const native = fakeNative(false);
  mockNative.current = native;
  await renderScreen();
  await screen.findByText('Sem acesso ao uso.');

  await act(async () => {
    fireEvent.press(screen.getByRole('button', { name: 'Abrir acesso ao uso' }));
    fireEvent.press(screen.getByRole('button', { name: 'Abrir sobreposição' }));
    fireEvent.press(screen.getByRole('button', { name: 'Abrir notificações' }));
  });
  expect(native.openUsageAccessSettings).toHaveBeenCalledTimes(1);
  expect(native.openOverlaySettings).toHaveBeenCalledTimes(1);
  expect(native.openNotificationSettings).toHaveBeenCalledTimes(1);
});

it.each(['preview', 'production'] as const)('em %s, volta ao início', async (environment) => {
  mockVariant.environment = environment;
  mockNative.current = fakeNative(true);
  await renderScreen();
  expect(screen).toHavePathname('/');
  expect(mockNative.current.listTargets).not.toHaveBeenCalled();
});

it('mostra o que o nativo guardou da configuração e os eventos pendentes', async () => {
  config = JSON.stringify({
    compulsions: [{}, {}],
    moderationRules: [{}],
    riskAppRules: [{}, {}, {}],
  });
  const native = fakeNative(true);
  native.getServiceStatus.mockReturnValue({ ...STOPPED, pendingEvents: 2 });
  mockNative.current = native;
  await renderScreen();

  expect(
    await screen.findByText(
      'Configuração recebida: 2 compulsão(ões), 1 limite(s) de vídeos, 3 app(s) de risco',
    ),
  ).toBeOnTheScreen();
  expect(screen.getByText('Eventos aguardando importação: 2')).toBeOnTheScreen();
});

it('sem configuração, avisa; "Sincronizar agora" roda a sincronização do app', async () => {
  mockNative.current = fakeNative(true);
  await renderScreen();
  expect(await screen.findByText('O nativo ainda não recebeu configuração.')).toBeOnTheScreen();

  await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Sincronizar agora' })));
  expect(mockSync).toHaveBeenCalledTimes(1);
});

it('mostra as regras de hoje e liga o limite de teste', async () => {
  moment = {
    rules: {
      dayKey: '2026-11-08',
      compulsions: { '3': { interruptions: 2, continues: 1, stopped: false } },
    },
    usage: { 'com.instagram.android': 3 * 60_000 },
    foreground: 'com.instagram.android',
    lastShow: {
      at: new Date(2026, 10, 8, 9, 5, 7).getTime(),
      compulsionId: 3,
      target: 'com.instagram.android',
    },
    testLimitMinutes: null,
  };
  const native = fakeNative(true);
  mockNative.current = native;
  await renderScreen();

  expect(
    await screen.findByText('Compulsão 3: 2 tela(s), 1 continuar, encerrada: não'),
  ).toBeOnTheScreen();
  expect(screen.getByText('App na frente: Instagram')).toBeOnTheScreen();
  expect(screen.getByText('Instagram: 3 min')).toBeOnTheScreen();
  expect(screen.getByText('Última tela pedida: Instagram, 08/11 09:05:07')).toBeOnTheScreen();

  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Usar limite de 1 minuto' })),
  );
  expect(native.setTestLimit).toHaveBeenCalledWith(1);
  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Voltar aos limites reais' })),
  );
  expect(native.setTestLimit).toHaveBeenLastCalledWith(null);
});

it('mostra o estado das notificações e dispara cada uma', async () => {
  const native = fakeNative(true);
  mockNative.current = native;
  await renderScreen();

  expect(
    await screen.findByText('Lembretes enviados hoje: 2 · próximo alarme: nunca'),
  ).toBeOnTheScreen();
  expect(screen.getByText('Recomeço esperando o desbloqueio.')).toBeOnTheScreen();

  await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Disparar check-in' })));
  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Disparar proteção pausada' })),
  );
  expect(native.debugFireNotification).toHaveBeenCalledWith('check_in');
  expect(native.debugFireNotification).toHaveBeenCalledWith('protection_paused');

  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Disparar aviso do fim do teste' })),
  );
  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: 'Disparar fim do teste' })),
  );
  expect(native.debugFireNotification).toHaveBeenCalledWith('trial_warning');
  expect(native.debugFireNotification).toHaveBeenCalledWith('trial_ended');
});

describe('ferramentas de teste (spec 03, 5.10)', () => {
  const press = (name: string) =>
    act(async () => fireEvent.press(screen.getByRole('button', { name })));

  it('zerar hoje: importa a fila antes, zera o nativo e o dia no banco, e reenvia', async () => {
    const native = fakeNative(true);
    mockNative.current = native;
    await renderScreen();
    await screen.findByText('Acesso ao uso: permitido');
    const order: string[] = [];
    mockSync.mockImplementation(async () => void order.push('sync'));
    native.debugResetToday.mockImplementation(() => void order.push('native'));
    mockClearDay.mockImplementation(() => void order.push('database'));

    await press('Zerar o estado de hoje');
    expect(order).toEqual(['sync', 'native', 'database', 'sync']);
    expect(mockClearDay).toHaveBeenCalledWith(toDayKey(new Date()));
  });

  it('mostra a tela de interrupção e avisa quando não dá', async () => {
    const native = fakeNative(true);
    mockNative.current = native;
    await renderScreen();
    await screen.findByText('Acesso ao uso: permitido');

    await press('Mostrar a tela de interrupção');
    expect(native.debugShowInterruption).toHaveBeenCalledTimes(1);
    const failure = 'Sem regra com tela ou sem a permissão de sobreposição.';
    expect(screen.queryByText(failure)).not.toBeOnTheScreen();

    native.debugShowInterruption.mockReturnValue(false);
    await press('Mostrar a tela de interrupção');
    expect(screen.getByText(failure)).toBeOnTheScreen();
  });

  it('parar só o serviço não desliga o monitoramento', async () => {
    const native = fakeNative(true);
    mockNative.current = native;
    await renderScreen();
    await screen.findByText('Acesso ao uso: permitido');

    await press('Parar só o serviço (sem desligar)');
    expect(native.debugStopService).toHaveBeenCalledTimes(1);
    expect(native.stopMonitoring).not.toHaveBeenCalled();
  });

  it('lista os eventos da fila por tipo', async () => {
    const native = fakeNative(true);
    native.getPendingEvents.mockResolvedValue(
      JSON.stringify([
        { type: 'limit_reached' },
        { type: 'day_failed' },
        { type: 'limit_reached' },
      ]),
    );
    mockNative.current = native;
    await renderScreen();
    expect(await screen.findByText('limit_reached: 2')).toBeOnTheScreen();
    expect(screen.getByText('day_failed: 1')).toBeOnTheScreen();
  });
});

describe('ferramenta do catálogo (spec 04, 5.12)', () => {
  const press = (name: string) =>
    act(async () => fireEvent.press(screen.getByRole('button', { name })));

  it('mostra o catálogo embutido em uso e a consulta forçada sem endereço', async () => {
    await renderScreen();
    expect(
      await screen.findByText('Catálogo em uso: embutido no app, versão 3 (2026-11-30)'),
    ).toBeOnTheScreen();
    expect(screen.getByText('Última consulta válida: nunca')).toBeOnTheScreen();
    expect(
      screen.getByText('Endereço do conteúdo: não configurado (só o embutido)'),
    ).toBeOnTheScreen();

    await press('Atualizar o catálogo agora');
    expect(await screen.findByText('Sem endereço do conteúdo nesta variante.')).toBeOnTheScreen();
  });
});

describe('ferramenta da assinatura (spec 05, 5.12; passo 2)', () => {
  const press = (name: string) =>
    act(async () => fireEvent.press(screen.getByRole('button', { name })));

  afterEach(() => {
    mockTrial.current = null;
    mockStoredTrial.current = null;
  });

  it('encurtar o teste: termina em 2 minutos, guarda o original e volta a ele', async () => {
    const original = createTrial(new Date(2026, 11, 5, 15, 32));
    mockTrial.current = original;
    const before = Date.now();
    await renderScreen();
    await press('Encurtar o teste: termina em 2 minutos');
    const shortened = mockTrial.current as Trial | null;
    expect(shortened?.endsAt.getTime()).toBeGreaterThanOrEqual(before + 2 * 60 * 1000);
    expect(shortened?.endsAt.getTime()).toBeLessThan(Date.now() + 2 * 60 * 1000 + 1);
    expect(mockStoredTrial.current).toEqual(original);
    expect(screen.getByText('Teste encurtado: o original está guardado.')).toBeOnTheScreen();

    // Encurtar de novo não troca o original guardado.
    await press('Encurtar o teste: termina em 2 minutos');
    expect(mockStoredTrial.current).toEqual(original);

    await press('Voltar ao teste original');
    expect(mockTrial.current).toEqual(original);
    expect(mockStoredTrial.current).toBeNull();
    expect(screen.queryByRole('button', { name: 'Voltar ao teste original' })).toBeNull();
  });

  it('teste terminando amanhã (véspera, para o aviso do passo 5), com o original guardado', async () => {
    const original = createTrial(new Date(2026, 11, 5, 15, 32));
    mockTrial.current = original;
    const before = Date.now();
    await renderScreen();
    await press('Encurtar o teste: termina amanhã, nesta hora');
    const tomorrow = mockTrial.current as Trial | null;
    expect(tomorrow?.endsAt.getTime()).toBeGreaterThanOrEqual(before + 24 * 60 * 60 * 1000);
    expect(tomorrow?.endsAt.getTime()).toBeLessThan(Date.now() + 24 * 60 * 60 * 1000 + 1);
    expect(mockStoredTrial.current).toEqual(original);
  });

  it('sem teste guardado: nada a encurtar', async () => {
    await renderScreen();
    expect(await screen.findByText('Teste de 7 dias: nenhum')).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Encurtar o teste: termina em 2 minutos' }),
    ).toBeDisabled();
  });

  it('sem chave: o serviço falso; assinar liga o Premium e restaurar acha a compra', async () => {
    mockTrial.current = createTrial(new Date());
    await renderScreen();
    expect(await screen.findByText('Serviço em uso: serviço falso')).toBeOnTheScreen();
    expect(
      screen.getByText('Chave do Test Store: não configurada (só o serviço falso)'),
    ).toBeOnTheScreen();
    expect(screen.getByText('Plano agora: teste de 7 dias')).toBeOnTheScreen();
    // Sem chave, não há como trocar para o Test Store.
    expect(screen.queryByRole('button', { name: /Usar o Test Store/ })).toBeNull();

    await press('Ver os planos e os preços');
    expect(screen.getByText('Mensal: R$ 19,90')).toBeOnTheScreen();
    expect(screen.getByText('Anual: R$ 129,90')).toBeOnTheScreen();

    await press('Assinar o mensal');
    expect(await screen.findByText('Compra concluída: Premium ativo.')).toBeOnTheScreen();
    expect(screen.getByText('Plano agora: Premium')).toBeOnTheScreen();
    expect(screen.getByText(/^Premium: ativo até .*, renova sozinho$/)).toBeOnTheScreen();

    await press('Falso: tirar o Premium do aparelho (como reinstalar)');
    expect(await screen.findByText('Premium: inativo')).toBeOnTheScreen();
    await press('Restaurar compras');
    expect(await screen.findByText('Compras restauradas: Premium ativo.')).toBeOnTheScreen();

    await press('Falso: apagar a compra (como deixar expirar)');
    await press('Restaurar compras');
    expect(await screen.findByText('Nada a restaurar nesta conta.')).toBeOnTheScreen();
    expect(screen.getByText('Plano agora: teste de 7 dias')).toBeOnTheScreen();
  });
});
