// Interface própria da assinatura (spec 05, 4.1): o resto do app conversa só
// com ela, nunca com o SDK do RevenueCat. Duas implementações: a do RevenueCat
// (Test Store no development, Google Play na produção) e a falsa (testes, prévia
// e Maestro). As regras do plano ficam em src/domain/plan.ts.

/** Direito de acesso do Premium no RevenueCat (spec 05, 5.7). */
export const PREMIUM_ENTITLEMENT = 'premium';

export const SUBSCRIPTION_PERIODS = ['monthly', 'annual'] as const;
export type SubscriptionPeriod = (typeof SUBSCRIPTION_PERIODS)[number];

/** Um plano à venda, com o preço já formatado pela loja. */
export type SubscriptionPlan = {
  readonly period: SubscriptionPeriod;
  /** Preço formatado pela loja, na moeda do usuário (ex.: "R$ 19,90"). */
  readonly priceLabel: string;
  /**
   * Preço equivalente por mês, formatado pela loja (no anual, o total dividido
   * por 12, aproximado). Null quando a loja não informa: a tela não mostra.
   */
  readonly pricePerMonthLabel: string | null;
  /** Preço equivalente por ano, formatado pela loja (no mensal, 12 meses). */
  readonly pricePerYearLabel: string | null;
  readonly price: number;
  readonly currencyCode: string;
};

/** Estado do Premium. Só isto sai do serviço: nada de identificador ou conta. */
export type PremiumStatus = {
  readonly active: boolean;
  /** Fim do período pago (ou da carência); null sem assinatura ou sem data. */
  readonly expiresAt: Date | null;
  /** Renova sozinha no fim do período (false depois de cancelar). */
  readonly willRenew: boolean;
};

export const INACTIVE_PREMIUM: PremiumStatus = { active: false, expiresAt: null, willRenew: false };

/** Por que uma operação não deu certo, no que a tela precisa distinguir. */
export const SUBSCRIPTION_FAILURES = [
  /** Sem internet ou servidor fora. */
  'network',
  /** Compras bloqueadas no aparelho ou na conta (ex.: controle dos pais). */
  'not_allowed',
  /** Nenhum plano à venda, ou o serviço não está configurado. */
  'unavailable',
  /** A conta Google já tem a assinatura: o caminho é restaurar. */
  'already_owned',
  /** Problema na loja (inclui a falha simulada pelo Test Store). */
  'store',
  'unknown',
] as const;
export type SubscriptionFailure = (typeof SUBSCRIPTION_FAILURES)[number];

export class SubscriptionError extends Error {
  constructor(readonly reason: SubscriptionFailure) {
    super(`Assinatura: ${reason}`);
    this.name = 'SubscriptionError';
  }
}

export type PurchaseOutcome =
  | { readonly status: 'purchased'; readonly premium: PremiumStatus }
  | { readonly status: 'cancelled' }
  /** Pagamento pendente (ex.: boleto): o Premium só vem quando a loja confirmar. */
  | { readonly status: 'pending' }
  | { readonly status: 'failed'; readonly reason: SubscriptionFailure };

export type RestoreOutcome =
  | { readonly status: 'restored'; readonly premium: PremiumStatus }
  | { readonly status: 'nothing_to_restore' }
  | { readonly status: 'failed'; readonly reason: SubscriptionFailure };

/** De onde vem o serviço em uso (tela de conferência, spec 05, 5.12). */
export type SubscriptionServiceKind = 'revenuecat' | 'fake' | 'unavailable';

export type PremiumListener = (premium: PremiumStatus) => void;

export interface SubscriptionService {
  readonly kind: SubscriptionServiceKind;
  /** Planos à venda, na ordem mensal e anual. Lança SubscriptionError. */
  getPlans(): Promise<readonly SubscriptionPlan[]>;
  /**
   * Estado do Premium. O RevenueCat responde do que guardou no aparelho quando
   * não há internet; sem nada guardado, lança SubscriptionError e quem chama
   * mantém o último estado conhecido (spec 05, 4.2).
   */
  getPremium(): Promise<PremiumStatus>;
  purchase(period: SubscriptionPeriod): Promise<PurchaseOutcome>;
  restore(): Promise<RestoreOutcome>;
  /** Avisa quando o estado muda (compra, renovação, fim). Devolve o cancelamento. */
  onPremiumChange(listener: PremiumListener): () => void;
}
