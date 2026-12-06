import {
  FAKE_PLANS,
  FakeSubscriptionService,
  memoryFakeStorage,
  parseFakeSubscriptionState,
} from './FakeSubscriptionService';
import { INACTIVE_PREMIUM, SubscriptionError } from './types';

const NOW = new Date(2026, 11, 5, 15, 0);

function service(storage = memoryFakeStorage()) {
  return { storage, fake: new FakeSubscriptionService(storage, () => NOW) };
}

describe('serviço falso da assinatura', () => {
  it('planos mensal e anual com os preços de lançamento (spec 05, 5.7)', async () => {
    const { fake } = service();
    expect(await fake.getPlans()).toEqual(FAKE_PLANS);
    expect(FAKE_PLANS.map((plan) => [plan.period, plan.priceLabel])).toEqual([
      ['monthly', 'R$ 19,90'],
      ['annual', 'R$ 129,90'],
    ]);
  });

  it('sem compra, sem Premium', async () => {
    expect(await service().fake.getPremium()).toEqual(INACTIVE_PREMIUM);
  });

  it('comprar liga o Premium, avisa quem escuta e guarda a compra', async () => {
    const { fake, storage } = service();
    const listener = jest.fn();
    fake.onPremiumChange(listener);

    const outcome = await fake.purchase('annual');

    const premium = { active: true, expiresAt: new Date(2027, 11, 5, 15, 0), willRenew: true };
    expect(outcome).toEqual({ status: 'purchased', premium });
    expect(listener).toHaveBeenCalledWith(premium);
    expect(await fake.getPremium()).toEqual(premium);
    // Outra abertura do app lê o que ficou guardado.
    expect(await new FakeSubscriptionService(storage, () => NOW).getPremium()).toEqual(premium);
  });

  it('o mensal vence um mês depois', async () => {
    const outcome = await service().fake.purchase('monthly');
    expect(outcome.status === 'purchased' && outcome.premium.expiresAt).toEqual(
      new Date(2027, 0, 5, 15, 0),
    );
  });

  it('quem já tem a assinatura não compra de novo: o caminho é restaurar', async () => {
    const { fake } = service();
    await fake.purchase('monthly');
    fake.unlink();
    expect(await fake.purchase('annual')).toEqual({ status: 'failed', reason: 'already_owned' });
  });

  it('restaurar depois de "reinstalar" devolve o Premium', async () => {
    const { fake } = service();
    await fake.purchase('monthly');
    fake.unlink();
    expect((await fake.getPremium()).active).toBe(false);

    const outcome = await fake.restore();

    expect(outcome.status).toBe('restored');
    expect((await fake.getPremium()).active).toBe(true);
  });

  it('restaurar sem compra: nada a restaurar', async () => {
    const { fake } = service();
    expect(await fake.restore()).toEqual({ status: 'nothing_to_restore' });
    await fake.purchase('monthly');
    fake.clear();
    expect(await fake.restore()).toEqual({ status: 'nothing_to_restore' });
    expect((await fake.getPremium()).active).toBe(false);
  });

  it('resultado forçado vale só para a próxima operação', async () => {
    const { fake } = service();
    fake.setNextResult({ status: 'cancelled' });
    expect(await fake.purchase('monthly')).toEqual({ status: 'cancelled' });
    expect((await fake.getPremium()).active).toBe(false);

    fake.setNextResult({ status: 'failed', reason: 'network' });
    await expect(fake.getPlans()).rejects.toEqual(new SubscriptionError('network'));
    expect(await fake.getPlans()).toEqual(FAKE_PLANS);

    fake.setNextResult({ status: 'pending' });
    expect(await fake.purchase('monthly')).toEqual({ status: 'pending' });
    expect((await fake.purchase('monthly')).status).toBe('purchased');
  });

  it('cancelar a escuta para de avisar', async () => {
    const { fake } = service();
    const listener = jest.fn();
    fake.onPremiumChange(listener)();
    await fake.purchase('monthly');
    expect(listener).not.toHaveBeenCalled();
  });
});

describe('parseFakeSubscriptionState', () => {
  it('lê o que o serviço guarda', () => {
    const state = { owned: { period: 'annual', purchasedAt: NOW.getTime() }, linked: true };
    expect(parseFakeSubscriptionState(JSON.stringify(state))).toEqual(state);
    expect(parseFakeSubscriptionState('{"owned":null,"linked":false}')).toEqual({
      owned: null,
      linked: false,
    });
  });

  it.each([
    null,
    '',
    'x',
    '{}',
    '{"owned":null}',
    '{"owned":{"period":"weekly","purchasedAt":1},"linked":true}',
    '{"owned":{"period":"monthly"},"linked":true}',
  ])('formato inválido vale como vazio (%p)', (raw) => {
    expect(parseFakeSubscriptionState(raw)).toBeNull();
  });
});
