import { chooseSubscriptionService, isDevSubscriptionChoice } from './selection';

const KEY = 'test_AbC123';

describe('qual serviço de assinatura cada variante usa (spec 05, 5.12)', () => {
  it('development: o Test Store por padrão; o falso quando escolhido ou sem chave', () => {
    const choose = (apiKey: string | null, devChoice: 'revenuecat' | 'fake' | null) =>
      chooseSubscriptionService({ environment: 'development', apiKey, devChoice });
    expect(choose(KEY, null)).toBe('revenuecat');
    expect(choose(KEY, 'revenuecat')).toBe('revenuecat');
    expect(choose(KEY, 'fake')).toBe('fake');
    expect(choose(null, null)).toBe('fake');
    expect(choose(null, 'revenuecat')).toBe('fake');
  });

  it('prévia: sempre o falso (build de release não usa o Test Store)', () => {
    for (const devChoice of [null, 'revenuecat', 'fake'] as const) {
      expect(chooseSubscriptionService({ environment: 'preview', apiKey: KEY, devChoice })).toBe(
        'fake',
      );
    }
  });

  it('produção: o RevenueCat com a chave; sem ela, nenhum; nunca o falso', () => {
    for (const devChoice of [null, 'revenuecat', 'fake'] as const) {
      expect(
        chooseSubscriptionService({ environment: 'production', apiKey: 'goog_x', devChoice }),
      ).toBe('revenuecat');
      expect(
        chooseSubscriptionService({ environment: 'production', apiKey: null, devChoice }),
      ).toBe('unavailable');
    }
  });

  it('reconhece só as duas escolhas da tela de conferência', () => {
    expect(isDevSubscriptionChoice('revenuecat')).toBe(true);
    expect(isDevSubscriptionChoice('fake')).toBe(true);
    expect(isDevSubscriptionChoice('unavailable')).toBe(false);
    expect(isDevSubscriptionChoice(null)).toBe(false);
  });
});
