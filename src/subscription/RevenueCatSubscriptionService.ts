import Purchases, {
  DEVICE_IDENTIFIER_COLLECTION_MODE,
  LOG_LEVEL,
  PACKAGE_TYPE,
  PURCHASES_ERROR_CODE,
  type CustomerInfo,
  type PurchasesOffering,
  type PurchasesPackage,
} from 'react-native-purchases';

import {
  INACTIVE_PREMIUM,
  PREMIUM_ENTITLEMENT,
  SubscriptionError,
  type PremiumListener,
  type PremiumStatus,
  type PurchaseOutcome,
  type RestoreOutcome,
  type SubscriptionFailure,
  type SubscriptionPeriod,
  type SubscriptionPlan,
  type SubscriptionService,
} from './types';

// Implementação com o RevenueCat (spec 05, 4.1 e 4.4). Regras de privacidade
// (CLAUDE.md, seção 9; spec 05, 4.4):
// - só o identificador anônimo: `configure` sem `appUserID`, e nada de
//   `logIn`, atributos (`setAttributes`, `setEmail`...) ou integrações;
// - nenhum identificador do aparelho enviado por conta própria (MANUAL_ONLY, e
//   `collectDeviceIdentifiers` nunca é chamado);
// - sem diagnósticos do SDK;
// - logs do SDK só no development; fora dele, nenhum (nem no logcat).

const PACKAGE_PERIODS: Readonly<Partial<Record<PACKAGE_TYPE, SubscriptionPeriod>>> = {
  [PACKAGE_TYPE.MONTHLY]: 'monthly',
  [PACKAGE_TYPE.ANNUAL]: 'annual',
};

const NETWORK_ERRORS: readonly PURCHASES_ERROR_CODE[] = [
  PURCHASES_ERROR_CODE.NETWORK_ERROR,
  PURCHASES_ERROR_CODE.OFFLINE_CONNECTION_ERROR,
  PURCHASES_ERROR_CODE.API_ENDPOINT_BLOCKED,
  PURCHASES_ERROR_CODE.PRODUCT_REQUEST_TIMED_OUT_ERROR,
];

const STORE_ERRORS: readonly PURCHASES_ERROR_CODE[] = [
  PURCHASES_ERROR_CODE.STORE_PROBLEM_ERROR,
  PURCHASES_ERROR_CODE.PURCHASE_INVALID_ERROR,
  PURCHASES_ERROR_CODE.TEST_STORE_SIMULATED_PURCHASE_ERROR,
];

/** Código do erro do SDK, se for um (os erros chegam como objetos simples). */
function errorCode(error: unknown): string | null {
  if (typeof error !== 'object' || error === null || !('code' in error)) return null;
  const { code } = error as { code: unknown };
  return typeof code === 'string' || typeof code === 'number' ? String(code) : null;
}

/** Tradução dos erros do SDK para os motivos da interface própria. */
export function failureOf(error: unknown): SubscriptionFailure {
  if (error instanceof SubscriptionError) return error.reason;
  const code = errorCode(error) as PURCHASES_ERROR_CODE | null;
  if (code === null) return 'unknown';
  if (NETWORK_ERRORS.includes(code)) return 'network';
  if (STORE_ERRORS.includes(code)) return 'store';
  switch (code) {
    case PURCHASES_ERROR_CODE.PURCHASE_NOT_ALLOWED_ERROR:
    case PURCHASES_ERROR_CODE.INSUFFICIENT_PERMISSIONS_ERROR:
      return 'not_allowed';
    case PURCHASES_ERROR_CODE.PRODUCT_ALREADY_PURCHASED_ERROR:
    case PURCHASES_ERROR_CODE.RECEIPT_ALREADY_IN_USE_ERROR:
      return 'already_owned';
    case PURCHASES_ERROR_CODE.PRODUCT_NOT_AVAILABLE_FOR_PURCHASE_ERROR:
    case PURCHASES_ERROR_CODE.CONFIGURATION_ERROR:
    case PURCHASES_ERROR_CODE.INVALID_CREDENTIALS_ERROR:
      return 'unavailable';
    default:
      return 'unknown';
  }
}

/** Estado do Premium a partir do CustomerInfo: só o direito `premium`. */
export function premiumOf(info: CustomerInfo): PremiumStatus {
  const entitlement = info.entitlements.active[PREMIUM_ENTITLEMENT];
  if (!entitlement?.isActive) {
    // Assinatura que já terminou: o vencimento passado marca o fim do Premium
    // (pausa dos vídeos curtos e tela de transição, spec 05, 5.3).
    const ended = info.entitlements.all[PREMIUM_ENTITLEMENT];
    return ended?.expirationDateMillis != null
      ? { ...INACTIVE_PREMIUM, expiresAt: new Date(ended.expirationDateMillis) }
      : INACTIVE_PREMIUM;
  }
  return {
    active: true,
    expiresAt:
      entitlement.expirationDateMillis === null ? null : new Date(entitlement.expirationDateMillis),
    willRenew: entitlement.willRenew,
  };
}

export type RevenueCatOptions = {
  /** Chave pública do SDK (Test Store no development, Google Play na produção). */
  readonly apiKey: string;
  /** Logs do SDK no logcat: só no development. */
  readonly debugLogs: boolean;
};

export class RevenueCatSubscriptionService implements SubscriptionService {
  readonly kind = 'revenuecat' as const;
  private configured: Promise<void> | null = null;
  private readonly listeners = new Set<PremiumListener>();
  private readonly onCustomerInfo = (info: CustomerInfo) => {
    const premium = premiumOf(info);
    for (const listener of this.listeners) listener(premium);
  };

  constructor(private readonly options: RevenueCatOptions) {}

  async getPlans(): Promise<readonly SubscriptionPlan[]> {
    const packages = await this.packages();
    return packages.map(({ period, pkg }) => ({
      period,
      priceLabel: pkg.product.priceString,
      pricePerMonthLabel: pkg.product.pricePerMonthString ?? null,
      pricePerYearLabel: pkg.product.pricePerYearString ?? null,
      price: pkg.product.price,
      currencyCode: pkg.product.currencyCode,
    }));
  }

  async getPremium(): Promise<PremiumStatus> {
    await this.ensureConfigured();
    try {
      return premiumOf(await Purchases.getCustomerInfo());
    } catch (error) {
      throw new SubscriptionError(failureOf(error));
    }
  }

  async purchase(period: SubscriptionPeriod): Promise<PurchaseOutcome> {
    try {
      const found = (await this.packages()).find((entry) => entry.period === period);
      if (!found) return { status: 'failed', reason: 'unavailable' };
      const { customerInfo } = await Purchases.purchasePackage(found.pkg);
      const premium = premiumOf(customerInfo);
      // Pagamento aceito sem o direito ativo: a loja ainda não confirmou.
      return premium.active ? { status: 'purchased', premium } : { status: 'pending' };
    } catch (error) {
      const code = errorCode(error);
      if (code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return { status: 'cancelled' };
      if (code === PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR) return { status: 'pending' };
      return { status: 'failed', reason: failureOf(error) };
    }
  }

  async restore(): Promise<RestoreOutcome> {
    try {
      await this.ensureConfigured();
      const premium = premiumOf(await Purchases.restorePurchases());
      return premium.active ? { status: 'restored', premium } : { status: 'nothing_to_restore' };
    } catch (error) {
      return { status: 'failed', reason: failureOf(error) };
    }
  }

  onPremiumChange(listener: PremiumListener): () => void {
    this.listeners.add(listener);
    void this.ensureConfigured().catch(() => undefined);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Os pacotes mensal e anual da oferta marcada como padrão no painel. */
  private async packages(): Promise<{ period: SubscriptionPeriod; pkg: PurchasesPackage }[]> {
    await this.ensureConfigured();
    let offering: PurchasesOffering | null;
    try {
      offering = (await Purchases.getOfferings()).current;
    } catch (error) {
      throw new SubscriptionError(failureOf(error));
    }
    const found = (offering?.availablePackages ?? []).flatMap((pkg) => {
      const period = PACKAGE_PERIODS[pkg.packageType];
      return period ? [{ period, pkg }] : [];
    });
    if (found.length === 0) throw new SubscriptionError('unavailable');
    return found.sort((a, b) => (a.period === b.period ? 0 : a.period === 'monthly' ? -1 : 1));
  }

  /** Configura o SDK no primeiro uso, uma vez por processo. */
  private ensureConfigured(): Promise<void> {
    this.configured ??= this.configure().catch((error: unknown) => {
      this.configured = null;
      throw new SubscriptionError(failureOf(error));
    });
    return this.configured;
  }

  private async configure(): Promise<void> {
    if (this.options.debugLogs) {
      await Purchases.setLogLevel(LOG_LEVEL.DEBUG);
    } else {
      // Fora do development, nenhum log do SDK: nem no logcat.
      await Purchases.setLogLevel(LOG_LEVEL.ERROR);
      Purchases.setLogHandler(() => undefined);
    }
    if (!(await Purchases.isConfigured())) {
      Purchases.configure({
        apiKey: this.options.apiKey,
        // Sem appUserID: o RevenueCat cria o identificador anônimo.
        deviceIdentifierCollectionMode: DEVICE_IDENTIFIER_COLLECTION_MODE.MANUAL_ONLY,
        diagnosticsEnabled: false,
      });
    }
    Purchases.addCustomerInfoUpdateListener(this.onCustomerInfo);
  }
}
