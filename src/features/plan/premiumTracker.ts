import type { PremiumStatus, SubscriptionService } from '@/subscription';

// Último estado conhecido do Premium (spec 05, 4.2): o app nunca rebaixa o
// usuário por falta de internet ou erro do serviço. Uma consulta que falha
// mantém o que se sabia; só uma resposta do serviço muda o estado. O RevenueCat
// também guarda o estado no aparelho e responde dele sem internet, então, depois
// de reabrir o app, o último estado volta pela própria consulta.

export type PremiumSnapshot = {
  /** Último estado conhecido; null enquanto o serviço nunca respondeu. */
  readonly premium: PremiumStatus | null;
  /** A última consulta falhou (o estado acima pode estar desatualizado). */
  readonly stale: boolean;
};

type Listener = (snapshot: PremiumSnapshot) => void;

export class PremiumTracker {
  private snapshot: PremiumSnapshot = { premium: null, stale: false };
  private readonly listeners = new Set<Listener>();
  private refreshing: Promise<PremiumSnapshot> | null = null;
  private firstRefresh: Promise<PremiumSnapshot> | null = null;

  constructor(private readonly service: SubscriptionService) {
    service.onPremiumChange((premium) => this.update({ premium, stale: false }));
  }

  current(): PremiumSnapshot {
    return this.snapshot;
  }

  /** Premium ativo pelo último estado conhecido (o que as regras do plano usam). */
  isPremiumActive(): boolean {
    return this.snapshot.premium?.active ?? false;
  }

  /**
   * Premium ativo pelo último estado conhecido, esperando a primeira consulta
   * do processo quando o serviço ainda não respondeu. Sem resposta (ex.: sem
   * internet e nada guardado), vale o que se sabe: não Premium. Só espera uma
   * vez: depois, quem consulta de novo é a volta ao app.
   */
  async knownPremiumActive(): Promise<boolean> {
    if (this.snapshot.premium === null) {
      this.firstRefresh ??= this.refresh();
      await this.firstRefresh;
    }
    return this.isPremiumActive();
  }

  /** Consulta o serviço; com erro, mantém o último estado e marca como desatualizado. */
  refresh(): Promise<PremiumSnapshot> {
    this.refreshing ??= this.service
      .getPremium()
      .then(
        (premium) => this.update({ premium, stale: false }),
        () => this.update({ ...this.snapshot, stale: true }),
      )
      .finally(() => {
        this.refreshing = null;
      });
    return this.refreshing;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private update(snapshot: PremiumSnapshot): PremiumSnapshot {
    this.snapshot = snapshot;
    for (const listener of this.listeners) listener(snapshot);
    return snapshot;
  }
}
