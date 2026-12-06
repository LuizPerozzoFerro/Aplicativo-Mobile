import type { Environment } from '@/config/variant';

import type { SubscriptionServiceKind } from './types';

// Qual serviço de assinatura cada variante usa (spec 05, 5.12; NOTAS-APP.md,
// "Fase 6 · Passo 2"):
// - development: o RevenueCat com o Test Store, ou o serviço falso, escolhido
//   na tela de conferência (o Maestro usa o falso); sem a chave, o falso;
// - prévia: sempre o falso (build de release não pode usar o Test Store);
// - produção: o RevenueCat com o Google Play; sem a chave, nenhum. Nunca o
//   falso, que daria Premium sem compra.

export const DEV_SUBSCRIPTION_CHOICES = ['revenuecat', 'fake'] as const;
export type DevSubscriptionChoice = (typeof DEV_SUBSCRIPTION_CHOICES)[number];

export function isDevSubscriptionChoice(value: unknown): value is DevSubscriptionChoice {
  return (
    typeof value === 'string' && (DEV_SUBSCRIPTION_CHOICES as readonly string[]).includes(value)
  );
}

export function chooseSubscriptionService(input: {
  readonly environment: Environment;
  readonly apiKey: string | null;
  /** Escolha da tela de conferência; só vale no development. */
  readonly devChoice: DevSubscriptionChoice | null;
}): SubscriptionServiceKind {
  switch (input.environment) {
    case 'development':
      return input.apiKey !== null && input.devChoice !== 'fake' ? 'revenuecat' : 'fake';
    case 'preview':
      return 'fake';
    case 'production':
      return input.apiKey !== null ? 'revenuecat' : 'unavailable';
  }
}
