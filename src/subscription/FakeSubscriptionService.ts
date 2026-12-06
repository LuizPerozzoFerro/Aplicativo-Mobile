import {
  INACTIVE_PREMIUM,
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

// Serviço falso (spec 05, 4.1 e 5.12): mesmos resultados sempre, sem loja nem
// internet. Usado no Jest, na prévia (que não pode usar o Test Store) e, por
// escolha na tela de conferência, no development e no Maestro.
//
// A "compra" fica guardada em `storage` (no app, um arquivo das ferramentas de
// desenvolvimento), para valer depois de fechar o app e para o "Restaurar
// compras" ter o que restaurar depois de "cancelar" na tela de conferência.

/** Preços de lançamento (spec 05, 5.7), formatados como a loja formataria. */
export const FAKE_PLANS: readonly SubscriptionPlan[] = [
  {
    period: 'monthly',
    priceLabel: 'R$ 19,90',
    pricePerMonthLabel: 'R$ 19,90',
    pricePerYearLabel: 'R$ 238,80',
    price: 19.9,
    currencyCode: 'BRL',
  },
  {
    period: 'annual',
    priceLabel: 'R$ 129,90',
    pricePerMonthLabel: 'R$ 10,82',
    pricePerYearLabel: 'R$ 129,90',
    price: 129.9,
    currencyCode: 'BRL',
  },
];

/** O que o serviço falso guarda entre aberturas do app. */
export type FakeSubscriptionState = {
  /** Assinatura comprada nesta "conta" (o que o Restaurar recupera). */
  readonly owned: { readonly period: SubscriptionPeriod; readonly purchasedAt: number } | null;
  /** O Premium está ligado neste aparelho. */
  readonly linked: boolean;
};

export type FakeSubscriptionStorage = {
  read(): FakeSubscriptionState | null;
  write(state: FakeSubscriptionState): void;
};

/** Resultado forçado da próxima compra ou restauração (testes e conferência). */
export type FakeNextResult =
  | { readonly status: 'cancelled' }
  | { readonly status: 'pending' }
  | { readonly status: 'failed'; readonly reason: SubscriptionFailure };

/** Lê o estado guardado; qualquer coisa fora do formato vale como vazio. */
export function parseFakeSubscriptionState(raw: string | null): FakeSubscriptionState | null {
  if (raw === null) return null;
  try {
    const value = JSON.parse(raw) as Partial<FakeSubscriptionState>;
    const owned = value.owned;
    const validOwned =
      owned === null ||
      (typeof owned === 'object' &&
        (owned.period === 'monthly' || owned.period === 'annual') &&
        typeof owned.purchasedAt === 'number');
    if (!validOwned || typeof value.linked !== 'boolean') return null;
    return { owned: owned ?? null, linked: value.linked };
  } catch {
    return null;
  }
}

const EMPTY_STATE: FakeSubscriptionState = { owned: null, linked: false };

export function memoryFakeStorage(
  initial: FakeSubscriptionState | null = null,
): FakeSubscriptionStorage {
  let state = initial;
  return {
    read: () => state,
    write: (next) => {
      state = next;
    },
  };
}

function addPeriod(from: number, period: SubscriptionPeriod): Date {
  const date = new Date(from);
  if (period === 'monthly') date.setMonth(date.getMonth() + 1);
  else date.setFullYear(date.getFullYear() + 1);
  return date;
}

export class FakeSubscriptionService implements SubscriptionService {
  readonly kind = 'fake' as const;
  private readonly listeners = new Set<PremiumListener>();
  private nextResult: FakeNextResult | null = null;

  constructor(
    private readonly storage: FakeSubscriptionStorage = memoryFakeStorage(),
    private readonly now: () => Date = () => new Date(),
  ) {}

  async getPlans(): Promise<readonly SubscriptionPlan[]> {
    const forced = this.takeNextResult();
    if (forced?.status === 'failed') throw new SubscriptionError(forced.reason);
    return FAKE_PLANS;
  }

  async getPremium(): Promise<PremiumStatus> {
    return this.premiumOf(this.state());
  }

  async purchase(period: SubscriptionPeriod): Promise<PurchaseOutcome> {
    const forced = this.takeNextResult();
    if (forced) return forced;
    // Como no Google Play: a conta que já tem a assinatura não compra de novo,
    // mesmo com o Premium fora do aparelho (o caminho é restaurar).
    if (this.state().owned) return { status: 'failed', reason: 'already_owned' };
    const next: FakeSubscriptionState = {
      owned: { period, purchasedAt: this.now().getTime() },
      linked: true,
    };
    const premium = this.save(next);
    return { status: 'purchased', premium };
  }

  async restore(): Promise<RestoreOutcome> {
    const forced = this.takeNextResult();
    if (forced?.status === 'failed') return forced;
    const current = this.state();
    if (!current.owned) return { status: 'nothing_to_restore' };
    const premium = this.save({ ...current, linked: true });
    return premium.active ? { status: 'restored', premium } : { status: 'nothing_to_restore' };
  }

  onPremiumChange(listener: PremiumListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Força o resultado da próxima operação (testes e tela de conferência). */
  setNextResult(result: FakeNextResult | null): void {
    this.nextResult = result;
  }

  /** Como reinstalar: o Premium sai do aparelho, a compra fica na "conta". */
  unlink(): void {
    this.save({ ...this.state(), linked: false });
  }

  /** Como cancelar e deixar expirar: a compra some da "conta". */
  clear(): void {
    this.save(EMPTY_STATE);
  }

  private state(): FakeSubscriptionState {
    return this.storage.read() ?? EMPTY_STATE;
  }

  private premiumOf(state: FakeSubscriptionState): PremiumStatus {
    if (!state.owned || !state.linked) return INACTIVE_PREMIUM;
    return {
      active: true,
      expiresAt: addPeriod(state.owned.purchasedAt, state.owned.period),
      willRenew: true,
    };
  }

  private save(state: FakeSubscriptionState): PremiumStatus {
    this.storage.write(state);
    const premium = this.premiumOf(state);
    for (const listener of this.listeners) listener(premium);
    return premium;
  }

  private takeNextResult(): FakeNextResult | null {
    const result = this.nextResult;
    this.nextResult = null;
    return result;
  }
}
