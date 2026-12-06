import { variant } from '@/config/variant';

import { FakeSubscriptionService } from './FakeSubscriptionService';
import { RevenueCatSubscriptionService } from './RevenueCatSubscriptionService';
import { chooseSubscriptionService } from './selection';
import { devSubscriptionChoice, fakeSubscriptionStorage } from './testStore';
import type { SubscriptionService } from './types';
import { UnavailableSubscriptionService } from './UnavailableSubscriptionService';

export * from './types';
export {
  FAKE_PLANS,
  FakeSubscriptionService,
  memoryFakeStorage,
  type FakeNextResult,
  type FakeSubscriptionState,
  type FakeSubscriptionStorage,
} from './FakeSubscriptionService';
export {
  chooseSubscriptionService,
  DEV_SUBSCRIPTION_CHOICES,
  type DevSubscriptionChoice,
} from './selection';
export { devSubscriptionChoice } from './testStore';
export { MANAGE_SUBSCRIPTIONS_URL } from './manage';

let current: SubscriptionService | null = null;

function create(): SubscriptionService {
  const kind = chooseSubscriptionService({
    environment: variant.environment,
    apiKey: variant.revenueCatApiKey,
    devChoice: variant.environment === 'development' ? devSubscriptionChoice.read() : null,
  });
  if (kind === 'revenuecat' && variant.revenueCatApiKey !== null) {
    // O SDK só é configurado no primeiro uso: com o serviço falso, nunca.
    return new RevenueCatSubscriptionService({
      apiKey: variant.revenueCatApiKey,
      debugLogs: variant.environment === 'development',
    });
  }
  if (kind === 'fake') return new FakeSubscriptionService(fakeSubscriptionStorage);
  return new UnavailableSubscriptionService();
}

/**
 * Ponto único de obtenção do serviço de assinatura (spec 05, 4.1). A escolha
 * vale até o app recarregar: a tela de conferência recarrega depois de trocar.
 */
export function getSubscription(): SubscriptionService {
  current ??= create();
  return current;
}
