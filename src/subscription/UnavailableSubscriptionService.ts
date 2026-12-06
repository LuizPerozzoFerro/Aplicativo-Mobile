import {
  INACTIVE_PREMIUM,
  SubscriptionError,
  type PremiumStatus,
  type PurchaseOutcome,
  type RestoreOutcome,
  type SubscriptionPlan,
  type SubscriptionService,
} from './types';

// Sem serviço de assinatura: a produção montada no computador sem a chave do
// Google Play (ex.: para o `check:manifest`). O build de loja não chega aqui: o
// app.config.ts recusa o build no EAS sem a chave. Nunca dá Premium e diz
// isso de forma explícita ('unavailable'), em vez de falhar em silêncio.
export class UnavailableSubscriptionService implements SubscriptionService {
  readonly kind = 'unavailable' as const;

  async getPlans(): Promise<readonly SubscriptionPlan[]> {
    throw new SubscriptionError('unavailable');
  }

  async getPremium(): Promise<PremiumStatus> {
    return INACTIVE_PREMIUM;
  }

  async purchase(): Promise<PurchaseOutcome> {
    return { status: 'failed', reason: 'unavailable' };
  }

  async restore(): Promise<RestoreOutcome> {
    return { status: 'failed', reason: 'unavailable' };
  }

  onPremiumChange(): () => void {
    return () => undefined;
  }
}
