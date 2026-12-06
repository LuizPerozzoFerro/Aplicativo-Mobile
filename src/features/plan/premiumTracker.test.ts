import { createTrial, getPlanState } from '@/domain/plan';
import {
  FakeSubscriptionService,
  INACTIVE_PREMIUM,
  memoryFakeStorage,
  SubscriptionError,
} from '@/subscription';

import { PremiumTracker } from './premiumTracker';

const NOW = new Date(2026, 11, 20, 10, 0);

function setup() {
  const fake = new FakeSubscriptionService(memoryFakeStorage(), () => NOW);
  return { fake, tracker: new PremiumTracker(fake) };
}

describe('último estado conhecido do Premium (spec 05, 4.2)', () => {
  it('começa desconhecido, sem Premium', () => {
    const { tracker } = setup();
    expect(tracker.current()).toEqual({ premium: null, stale: false });
    expect(tracker.isPremiumActive()).toBe(false);
  });

  it('a consulta traz o estado do serviço', async () => {
    const { fake, tracker } = setup();
    await fake.purchase('monthly');
    const snapshot = await tracker.refresh();
    expect(snapshot.premium?.active).toBe(true);
    expect(snapshot.stale).toBe(false);
    expect(tracker.isPremiumActive()).toBe(true);
  });

  it('sem internet, mantém o Premium que já conhecia: nunca rebaixa', async () => {
    const { fake, tracker } = setup();
    await fake.purchase('annual');
    await tracker.refresh();

    jest.spyOn(fake, 'getPremium').mockRejectedValueOnce(new SubscriptionError('network'));
    const snapshot = await tracker.refresh();

    expect(snapshot.stale).toBe(true);
    expect(snapshot.premium?.active).toBe(true);
    expect(tracker.isPremiumActive()).toBe(true);
    // Com o teste terminado, o plano continua Premium.
    const trial = createTrial(new Date(2026, 11, 1, 10, 0));
    expect(getPlanState({ trial, premiumActive: tracker.isPremiumActive(), now: NOW })).toBe(
      'premium',
    );
  });

  it('só uma resposta do serviço rebaixa (fim da assinatura)', async () => {
    const { fake, tracker } = setup();
    await fake.purchase('monthly');
    await tracker.refresh();
    fake.clear();
    expect((await tracker.refresh()).premium).toEqual(INACTIVE_PREMIUM);
    expect(tracker.isPremiumActive()).toBe(false);
  });

  it('as mudanças avisadas pelo serviço chegam sem consulta', async () => {
    const { fake, tracker } = setup();
    const listener = jest.fn();
    tracker.subscribe(listener);
    await fake.purchase('monthly');
    expect(listener).toHaveBeenCalledWith(
      expect.objectContaining({ premium: expect.objectContaining({ active: true }) }),
    );
    expect(tracker.isPremiumActive()).toBe(true);
  });

  it('consultas ao mesmo tempo viram uma só', async () => {
    const { fake, tracker } = setup();
    const spy = jest.spyOn(fake, 'getPremium');
    await Promise.all([tracker.refresh(), tracker.refresh()]);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('o Premium conhecido espera a primeira resposta do serviço: assinante não é rebaixado ao abrir', async () => {
    // Compra de antes desta abertura do app, guardada no aparelho.
    const fake = new FakeSubscriptionService(
      memoryFakeStorage({ owned: { period: 'annual', purchasedAt: NOW.getTime() }, linked: true }),
      () => NOW,
    );
    const tracker = new PremiumTracker(fake);
    // Ainda sem consulta: o estado é desconhecido, mas a resposta é esperada.
    expect(tracker.current().premium).toBeNull();
    expect(await tracker.knownPremiumActive()).toBe(true);
  });

  it('sem resposta do serviço, vale o que se sabe, e só uma espera por processo', async () => {
    const { fake, tracker } = setup();
    const spy = jest.spyOn(fake, 'getPremium').mockRejectedValue(new SubscriptionError('network'));
    expect(await tracker.knownPremiumActive()).toBe(false);
    expect(await tracker.knownPremiumActive()).toBe(false);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('com o estado já conhecido, não consulta de novo', async () => {
    const { fake, tracker } = setup();
    await tracker.refresh();
    const spy = jest.spyOn(fake, 'getPremium');
    expect(await tracker.knownPremiumActive()).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });
});
