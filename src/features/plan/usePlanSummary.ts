import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getRepositories } from '@/data/bootstrap';
import { getPlanState, type PlanState, type Trial } from '@/domain/plan';
import type { PremiumStatus } from '@/subscription';

import { usePremium } from './usePremium';

export type PlanSummary = {
  readonly state: PlanState;
  readonly trial: Trial | null;
  /** Último estado conhecido do Premium; null enquanto o serviço nunca respondeu. */
  readonly premium: PremiumStatus | null;
  /** A última consulta ao serviço falhou: o estado pode estar desatualizado. */
  readonly stale: boolean;
  /** Instante da última leitura (para os dias restantes do teste). */
  readonly now: Date;
};

/**
 * O plano atual (spec 05, 4.2), relido ao ganhar o foco: o teste vem do banco;
 * o Premium, do último estado conhecido do serviço de assinatura.
 */
export function usePlanSummary(): PlanSummary {
  const snapshot = usePremium();
  const [reading, setReading] = useState(() => ({
    trial: getRepositories().settings.getTrial(),
    now: new Date(),
  }));
  useFocusEffect(
    useCallback(() => {
      setReading({ trial: getRepositories().settings.getTrial(), now: new Date() });
    }, []),
  );
  return {
    state: getPlanState({
      trial: reading.trial,
      premiumActive: snapshot.premium?.active ?? false,
      now: reading.now,
    }),
    trial: reading.trial,
    premium: snapshot.premium,
    stale: snapshot.stale,
    now: reading.now,
  };
}
