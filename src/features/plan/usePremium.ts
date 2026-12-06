import { useEffect, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { getSubscription } from '@/subscription';

import { PremiumTracker, type PremiumSnapshot } from './premiumTracker';

let tracker: PremiumTracker | null = null;

/** O último estado conhecido do Premium no app, o mesmo para quem chamar. */
export function getAppPremiumTracker(): PremiumTracker {
  tracker ??= new PremiumTracker(getSubscription());
  return tracker;
}

/**
 * Mantém o estado do Premium em dia (spec 05, 4.2): consulta ao abrir o app e
 * ao voltar do segundo plano; compras, renovações e fins chegam pelo serviço.
 * Montar uma vez, no layout raiz.
 */
export function usePremiumRefresh(): void {
  useEffect(() => {
    const premium = getAppPremiumTracker();
    void premium.refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void premium.refresh();
    });
    return () => subscription.remove();
  }, []);
}

/** O último estado conhecido do Premium, atualizado quando muda. */
export function usePremium(): PremiumSnapshot {
  const premium = getAppPremiumTracker();
  return useSyncExternalStore(
    (listener) => premium.subscribe(listener),
    () => premium.current(),
  );
}
