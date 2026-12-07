import Purchases, { type CustomerInfo, type PurchasesOfferings } from 'react-native-purchases';

import { failureOf, RevenueCatSubscriptionService } from './RevenueCatSubscriptionService';
import { INACTIVE_PREMIUM, SubscriptionError } from './types';

// O SDK é a simulação do jest.setup.ts. Os objetos abaixo têm só os campos que
// o serviço lê.

const sdk = jest.mocked(Purchases);
const EXPIRES = Date.UTC(2027, 0, 5, 18, 0);

function customerInfo(entitlements: Record<string, object> = {}): CustomerInfo {
  return { entitlements: { active: entitlements, all: entitlements } } as unknown as CustomerInfo;
}

const PREMIUM_INFO = customerInfo({
  premium: { isActive: true, willRenew: true, expirationDateMillis: EXPIRES },
});

function pkg(
  packageType: string,
  priceString: string,
  price: number,
  perPeriod: { pricePerMonthString?: string | null; pricePerYearString?: string | null } = {},
) {
  return { packageType, product: { priceString, price, currencyCode: 'USD', ...perPeriod } };
}

function offerings(current: { availablePackages: object[] } | null): PurchasesOfferings {
  return { current, all: {} } as unknown as PurchasesOfferings;
}

const STANDARD = offerings({
  availablePackages: [
    pkg('ANNUAL', 'US$ 129,90', 129.9, {
      pricePerMonthString: 'US$ 10,83',
      pricePerYearString: 'US$ 129,90',
    }),
    pkg('WEEKLY', 'US$ 1,00', 1),
    pkg('MONTHLY', 'US$ 19,90', 19.9, {
      pricePerMonthString: 'US$ 19,90',
      pricePerYearString: 'US$ 238,80',
    }),
  ],
});

function sdkError(code: string) {
  return { code, message: 'erro', userInfo: { readableErrorCode: 'X' } };
}

function service(debugLogs = true) {
  return new RevenueCatSubscriptionService({ apiKey: 'test_AbC123', debugLogs });
}

beforeEach(() => {
  jest.clearAllMocks();
  sdk.isConfigured.mockResolvedValue(false);
  sdk.getOfferings.mockResolvedValue(STANDARD);
  sdk.getCustomerInfo.mockResolvedValue(customerInfo());
});

describe('configuração do SDK (privacidade, spec 05, 4.4)', () => {
  it('só com a chave: identificador anônimo, sem identificadores do aparelho, sem diagnósticos', async () => {
    await service().getPremium();

    expect(sdk.configure).toHaveBeenCalledTimes(1);
    expect(sdk.configure).toHaveBeenCalledWith({
      apiKey: 'test_AbC123',
      deviceIdentifierCollectionMode: 'MANUAL_ONLY',
      diagnosticsEnabled: false,
    });
    expect(sdk.configure.mock.calls[0]?.[0]).not.toHaveProperty('appUserID');
  });

  it('configura uma vez só, mesmo com várias chamadas', async () => {
    const subscription = service();
    await Promise.all([subscription.getPremium(), subscription.getPlans()]);
    await subscription.restore();
    expect(sdk.configure).toHaveBeenCalledTimes(1);
    expect(sdk.addCustomerInfoUpdateListener).toHaveBeenCalledTimes(1);
  });

  it('não configura de novo um SDK já configurado (recarga do JS)', async () => {
    sdk.isConfigured.mockResolvedValue(true);
    await service().getPremium();
    expect(sdk.configure).not.toHaveBeenCalled();
  });

  it('logs do SDK só no development', async () => {
    await service(true).getPremium();
    expect(sdk.setLogLevel).toHaveBeenCalledWith('DEBUG');
    expect(sdk.setLogHandler).not.toHaveBeenCalled();
  });

  it('fora do development, nenhum log: nem no logcat', async () => {
    await service(false).getPremium();
    expect(sdk.setLogLevel).toHaveBeenCalledWith('ERROR');
    expect(sdk.setLogHandler).toHaveBeenCalledTimes(1);
    // Os níveis são ajustados antes de configurar.
    expect(sdk.setLogHandler.mock.invocationCallOrder[0]).toBeLessThan(
      sdk.configure.mock.invocationCallOrder[0] ?? 0,
    );
  });

  it('erro ao configurar vira SubscriptionError e permite tentar de novo', async () => {
    sdk.configure.mockImplementationOnce(() => {
      throw sdkError('23');
    });
    const subscription = service();
    await expect(subscription.getPremium()).rejects.toEqual(new SubscriptionError('unavailable'));
    await expect(subscription.getPremium()).resolves.toEqual(INACTIVE_PREMIUM);
    expect(sdk.configure).toHaveBeenCalledTimes(2);
  });
});

describe('planos', () => {
  it('mensal e anual da oferta padrão, nessa ordem, com o preço da loja', async () => {
    expect(await service().getPlans()).toEqual([
      {
        period: 'monthly',
        priceLabel: 'US$ 19,90',
        pricePerMonthLabel: 'US$ 19,90',
        pricePerYearLabel: 'US$ 238,80',
        price: 19.9,
        currencyCode: 'USD',
      },
      {
        period: 'annual',
        priceLabel: 'US$ 129,90',
        pricePerMonthLabel: 'US$ 10,83',
        pricePerYearLabel: 'US$ 129,90',
        price: 129.9,
        currencyCode: 'USD',
      },
    ]);
  });

  it('sem o preço por mês ou por ano da loja: null (a tela não mostra)', async () => {
    sdk.getOfferings.mockResolvedValueOnce(
      offerings({
        availablePackages: [
          pkg('MONTHLY', 'US$ 19,90', 19.9, { pricePerMonthString: null }),
          pkg('ANNUAL', 'US$ 129,90', 129.9),
        ],
      }),
    );
    const plans = await service().getPlans();
    expect(plans.map((plan) => [plan.pricePerMonthLabel, plan.pricePerYearLabel])).toEqual([
      [null, null],
      [null, null],
    ]);
  });

  it('sem oferta padrão ou sem os pacotes: indisponível', async () => {
    sdk.getOfferings.mockResolvedValueOnce(offerings(null));
    await expect(service().getPlans()).rejects.toEqual(new SubscriptionError('unavailable'));
    sdk.getOfferings.mockResolvedValueOnce(
      offerings({ availablePackages: [pkg('WEEKLY', 'x', 1)] }),
    );
    await expect(service().getPlans()).rejects.toEqual(new SubscriptionError('unavailable'));
  });

  it('sem internet: erro de rede', async () => {
    sdk.getOfferings.mockRejectedValueOnce(sdkError('35'));
    await expect(service().getPlans()).rejects.toEqual(new SubscriptionError('network'));
  });
});

describe('estado do Premium', () => {
  it('Premium só com o direito "premium" ativo', async () => {
    sdk.getCustomerInfo.mockResolvedValueOnce(PREMIUM_INFO);
    expect(await service().getPremium()).toEqual({
      active: true,
      expiresAt: new Date(EXPIRES),
      willRenew: true,
    });

    sdk.getCustomerInfo.mockResolvedValueOnce(
      customerInfo({ outro: { isActive: true, willRenew: true, expirationDateMillis: EXPIRES } }),
    );
    expect(await service().getPremium()).toEqual(INACTIVE_PREMIUM);
  });

  it('terminada: não Premium, com o vencimento que já passou (fim do plano, spec 05, 5.3)', async () => {
    const ended = { isActive: false, willRenew: false, expirationDateMillis: EXPIRES };
    sdk.getCustomerInfo.mockResolvedValueOnce({
      entitlements: { active: {}, all: { premium: ended } },
    } as unknown as CustomerInfo);
    expect(await service().getPremium()).toEqual({
      active: false,
      expiresAt: new Date(EXPIRES),
      willRenew: false,
    });
  });

  it('cancelada, mas ainda no período: Premium sem renovação', async () => {
    sdk.getCustomerInfo.mockResolvedValueOnce(
      customerInfo({
        premium: { isActive: true, willRenew: false, expirationDateMillis: EXPIRES },
      }),
    );
    expect(await service().getPremium()).toEqual({
      active: true,
      expiresAt: new Date(EXPIRES),
      willRenew: false,
    });
  });

  it('erro sem nada guardado: SubscriptionError (quem chama mantém o último estado)', async () => {
    sdk.getCustomerInfo.mockRejectedValueOnce(sdkError('10'));
    await expect(service().getPremium()).rejects.toEqual(new SubscriptionError('network'));
  });

  it('avisa as mudanças que o SDK manda (compra, renovação, fim)', async () => {
    const subscription = service();
    const listener = jest.fn();
    subscription.onPremiumChange(listener);
    await subscription.getPremium();

    const sdkListener = sdk.addCustomerInfoUpdateListener.mock.calls[0]?.[0];
    if (!sdkListener) throw new Error('O serviço não escutou o SDK');
    sdkListener(PREMIUM_INFO);
    expect(listener).toHaveBeenLastCalledWith(expect.objectContaining({ active: true }));
    sdkListener(customerInfo());
    expect(listener).toHaveBeenLastCalledWith(INACTIVE_PREMIUM);
  });
});

describe('comprar', () => {
  it('compra o pacote do período escolhido', async () => {
    sdk.purchasePackage.mockResolvedValueOnce({
      customerInfo: PREMIUM_INFO,
    } as Awaited<ReturnType<typeof Purchases.purchasePackage>>);

    const outcome = await service().purchase('annual');

    expect(sdk.purchasePackage).toHaveBeenCalledWith(
      expect.objectContaining({ packageType: 'ANNUAL' }),
    );
    expect(outcome).toEqual({
      status: 'purchased',
      premium: { active: true, expiresAt: new Date(EXPIRES), willRenew: true },
    });
  });

  it('compra aceita sem o direito ativo: pendente', async () => {
    sdk.purchasePackage.mockResolvedValueOnce({
      customerInfo: customerInfo(),
    } as Awaited<ReturnType<typeof Purchases.purchasePackage>>);
    expect(await service().purchase('monthly')).toEqual({ status: 'pending' });
  });

  it.each([
    ['1', { status: 'cancelled' }],
    ['20', { status: 'pending' }],
    ['42', { status: 'failed', reason: 'store' }],
    ['6', { status: 'failed', reason: 'already_owned' }],
    ['3', { status: 'failed', reason: 'not_allowed' }],
    ['10', { status: 'failed', reason: 'network' }],
  ])('erro %s do SDK', async (code, expected) => {
    sdk.purchasePackage.mockRejectedValueOnce(sdkError(code));
    expect(await service().purchase('monthly')).toEqual(expected);
  });

  it('sem o pacote do período: indisponível, sem chamar a loja', async () => {
    sdk.getOfferings.mockResolvedValueOnce(
      offerings({ availablePackages: [pkg('MONTHLY', 'US$ 19,90', 19.9)] }),
    );
    expect(await service().purchase('annual')).toEqual({
      status: 'failed',
      reason: 'unavailable',
    });
    expect(sdk.purchasePackage).not.toHaveBeenCalled();
  });
});

describe('restaurar', () => {
  it('com a assinatura na conta Google: restaurada', async () => {
    sdk.restorePurchases.mockResolvedValueOnce(PREMIUM_INFO);
    expect((await service().restore()).status).toBe('restored');
  });

  it('sem assinatura: nada a restaurar', async () => {
    sdk.restorePurchases.mockResolvedValueOnce(customerInfo());
    expect(await service().restore()).toEqual({ status: 'nothing_to_restore' });
  });

  it('sem internet: falha de rede', async () => {
    sdk.restorePurchases.mockRejectedValueOnce(sdkError('35'));
    expect(await service().restore()).toEqual({ status: 'failed', reason: 'network' });
  });
});

describe('failureOf', () => {
  it.each([
    ['10', 'network'],
    ['35', 'network'],
    ['33', 'network'],
    ['32', 'network'],
    ['2', 'store'],
    ['4', 'store'],
    ['42', 'store'],
    ['3', 'not_allowed'],
    ['19', 'not_allowed'],
    ['6', 'already_owned'],
    ['7', 'already_owned'],
    ['5', 'unavailable'],
    ['23', 'unavailable'],
    ['11', 'unavailable'],
    ['0', 'unknown'],
    ['99', 'unknown'],
  ])('código %s → %s', (code, reason) => {
    expect(failureOf(sdkError(code))).toBe(reason);
  });

  it('erro que não é do SDK: desconhecido; SubscriptionError mantém o motivo', () => {
    expect(failureOf(new Error('x'))).toBe('unknown');
    expect(failureOf(null)).toBe('unknown');
    expect(failureOf(new SubscriptionError('network'))).toBe('network');
  });
});
