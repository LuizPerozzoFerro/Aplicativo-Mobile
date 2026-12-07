import type { Repositories } from '@/data/repositories';
import { getPauseChanges, getPlanEnd, getPlanState, needsPlanTransition } from '@/domain/plan';
import { INACTIVE_PREMIUM } from '@/subscription';

import type { PremiumSnapshot } from './premiumTracker';

export type PlanOnOpenResult = {
  /** Abrir a tela de transição agora (spec 05, 5.3): uma vez a cada fim. */
  readonly transition: boolean;
};

/**
 * Aplica o plano às compulsões ao abrir o app e ao voltar a ele (spec 05, 5.3
 * e 5.4): no gratuito, pausa os vídeos curtos a partir do dia seguinte ao fim;
 * no teste e no Premium, retoma as pausadas, e o dia de hoje já conta. Diz
 * também se a tela de transição precisa aparecer.
 *
 * **Só pausa com uma resposta do serviço de assinatura** (`premium` não nulo e
 * não desatualizado): sem ela, um assinante sem internet e sem nada guardado
 * pareceria gratuito, e a pausa congelaria a streak dele desde o fim do teste.
 * Retomar não tem esse risco e vale sempre.
 */
export function applyPlanOnOpen(
  repositories: Repositories,
  snapshot: PremiumSnapshot,
  now: Date,
): PlanOnOpenResult {
  // Qualquer resposta conta, também a guardada no aparelho pelo RevenueCat (que
  // responde do cache, mesmo velho, sem internet) e a de antes de uma consulta
  // que falhou (`stale`). Só "nunca respondeu" não conta.
  const known = snapshot.premium !== null;
  const premium = snapshot.premium ?? INACTIVE_PREMIUM;
  const trial = repositories.settings.getTrial();
  const state = getPlanState({ trial, premiumActive: premium.active, now });
  if (state === 'free' && !known) return { transition: false };

  if (state === 'premium') repositories.settings.markPremiumSeen(now);
  const end = getPlanEnd({
    trial,
    premium,
    premiumLastSeenAt: repositories.settings.get().premiumLastSeenAt,
    now,
  });
  const changes = getPauseChanges({
    compulsions: repositories.compulsions.list(),
    state,
    end,
    now,
  });
  for (const { id, startDayKey } of changes.pause) repositories.compulsions.pause(id, startDayKey);
  for (const { id, endDayKey } of changes.resume) repositories.compulsions.resume(id, endDayKey);

  const settings = repositories.settings.get();
  return {
    transition:
      settings.onboardingCompleted &&
      needsPlanTransition({ endedAt: end?.endedAt ?? null, seenAt: settings.planTransitionSeenAt }),
  };
}
