import type { Repositories } from '@/data/repositories';
import { needsTrialOnOpen } from '@/domain/plan';

/**
 * Na abertura do app: quem já concluiu o onboarding e ainda não tem teste
 * ganha os 7 dias a partir de agora (spec 05, 4.2 e S2). É quem já usava o app
 * ao instalar a Fase 6. Durante o onboarding, nada: o teste começa no
 * "Começar".
 */
export function startTrialOnOpen(repositories: Repositories, now: Date): void {
  const { onboardingCompleted, trialStartedAt } = repositories.settings.get();
  if (needsTrialOnOpen({ onboardingCompleted, trialStartedAt })) {
    repositories.settings.startTrial(now);
  }
}
