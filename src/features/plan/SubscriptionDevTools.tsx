import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DevSettings } from 'react-native';

import { variant } from '@/config/variant';
import { getRepositories } from '@/data/bootstrap';
import { getPlanState, shortenTrial, type PlanState } from '@/domain/plan';
import { formatDate } from '@/i18n/format';
import {
  devSubscriptionChoice,
  FakeSubscriptionService,
  getSubscription,
  type PurchaseOutcome,
  type RestoreOutcome,
  type SubscriptionFailure,
  type SubscriptionPeriod,
  type SubscriptionPlan,
  type SubscriptionServiceKind,
} from '@/subscription';
import { Button, Text } from '@/ui';

import { trialTestStore } from './trialTestStore';
import { usePremium } from './usePremium';

/** Quanto tempo o teste encurtado ainda dura (spec 05, 5.12: "termina em 2 minutos"). */
const SHORT_TRIAL_MINUTES = 2;
/** Teste terminando daqui a 24 h: hoje é a véspera, e o aviso sai às 9h ou já (spec 05, 5.2). */
const TOMORROW_TRIAL_MINUTES = 24 * 60;

// Ferramenta de teste da assinatura (spec 05, 5.12; passo 2), só na tela de
// conferência do development: qual serviço está em uso, o estado do Premium
// (sem dados pessoais), os planos e os preços, comprar e restaurar, e a troca
// entre o Test Store e o serviço falso, e encurtar o teste de 7 dias (passo 4,
// para conferir o fim do teste com o app fechado), e deixar o teste terminando
// amanhã (passo 5, para o aviso da véspera). Disparar as notificações do teste
// fica na seção de notificações; forçar o plano vem no passo 8.
export function SubscriptionDevTools() {
  const { t } = useTranslation('dev');
  const subscription = getSubscription();
  const { premium, stale } = usePremium();
  const [plans, setPlans] = useState<readonly SubscriptionPlan[] | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [trial, setTrial] = useState(() => getRepositories().settings.getTrial());
  const [original, setOriginal] = useState(() => trialTestStore.read());

  /** Guarda o original (só o primeiro) e troca pelo teste que termina daqui a `minutes`. */
  const shorten = (minutes: number) => {
    const settings = getRepositories().settings;
    const current = settings.getTrial();
    if (current === null) return;
    if (trialTestStore.read() === null) trialTestStore.save(current);
    settings.replaceTrial(shortenTrial(new Date(), minutes));
    setTrial(settings.getTrial());
    setOriginal(trialTestStore.read());
  };

  const restoreTrial = () => {
    const saved = trialTestStore.read();
    if (saved === null) return;
    const settings = getRepositories().settings;
    settings.replaceTrial(saved);
    trialTestStore.clear();
    setTrial(settings.getTrial());
    setOriginal(null);
  };

  const kindTexts = {
    revenuecat: t('subscription.kinds.revenuecat'),
    fake: t('subscription.kinds.fake'),
    unavailable: t('subscription.kinds.unavailable'),
  } satisfies Record<SubscriptionServiceKind, string>;
  const planTexts = {
    trial: t('subscription.planStates.trial'),
    premium: t('subscription.planStates.premium'),
    free: t('subscription.planStates.free'),
  } satisfies Record<PlanState, string>;
  const periodTexts = {
    monthly: t('subscription.periods.monthly'),
    annual: t('subscription.periods.annual'),
  } satisfies Record<SubscriptionPeriod, string>;
  const failureTexts = {
    network: t('subscription.failures.network'),
    not_allowed: t('subscription.failures.not_allowed'),
    unavailable: t('subscription.failures.unavailable'),
    already_owned: t('subscription.failures.already_owned'),
    store: t('subscription.failures.store'),
    unknown: t('subscription.failures.unknown'),
  } satisfies Record<SubscriptionFailure, string>;

  const describe = (outcome: PurchaseOutcome | RestoreOutcome): string => {
    switch (outcome.status) {
      case 'purchased':
        return t('subscription.results.purchased');
      case 'restored':
        return t('subscription.results.restored');
      case 'nothing_to_restore':
        return t('subscription.results.nothing_to_restore');
      case 'cancelled':
        return t('subscription.results.cancelled');
      case 'pending':
        return t('subscription.results.pending');
      case 'failed':
        return t('subscription.results.failed', { reason: failureTexts[outcome.reason] });
    }
  };

  const loadPlans = async () => {
    setResult(null);
    try {
      setPlans(await subscription.getPlans());
    } catch (error) {
      const reason = (error as { reason?: SubscriptionFailure }).reason ?? 'unknown';
      setPlans(null);
      setResult(t('subscription.results.failed', { reason: failureTexts[reason] }));
    }
  };

  const purchase = async (period: SubscriptionPeriod) => {
    setResult(null);
    setResult(describe(await subscription.purchase(period)));
  };

  const restore = async () => {
    setResult(null);
    setResult(describe(await subscription.restore()));
  };

  const switchTo = (choice: 'revenuecat' | 'fake') => {
    devSubscriptionChoice.save(choice);
    // A escolha vale a partir da próxima carga do JS.
    DevSettings.reload();
  };

  const planState = getPlanState({
    trial,
    premiumActive: premium?.active ?? false,
    now: new Date(),
  });
  const fake = subscription instanceof FakeSubscriptionService ? subscription : null;

  return (
    <>
      <Text variant="heading">{t('subscription.title')}</Text>
      <Text>{t('subscription.kind', { kind: kindTexts[subscription.kind] })}</Text>
      <Text>
        {variant.revenueCatApiKey === null
          ? t('subscription.keyMissing')
          : t('subscription.keyConfigured')}
      </Text>
      <Text>{t('subscription.planState', { state: planTexts[planState] })}</Text>
      <Text>
        {trial === null
          ? t('subscription.trialNone')
          : t('subscription.trialEnds', {
              date: formatDate(trial.endsAt, { dateStyle: 'short', timeStyle: 'medium' }),
            })}
      </Text>
      {original ? <Text>{t('subscription.trialShortened')}</Text> : null}
      <Text>
        {premium === null
          ? t('subscription.premiumUnknown')
          : premium.active
            ? t('subscription.premiumActive', {
                date: premium.expiresAt
                  ? formatDate(premium.expiresAt, { dateStyle: 'short', timeStyle: 'short' })
                  : t('subscription.noDate'),
                renew: premium.willRenew ? t('subscription.renews') : t('subscription.noRenew'),
              })
            : t('subscription.premiumInactive')}
      </Text>
      {stale ? <Text>{t('subscription.stale')}</Text> : null}
      {plans?.map((plan) => (
        <Text key={plan.period}>
          {t('subscription.plan', { period: periodTexts[plan.period], price: plan.priceLabel })}
        </Text>
      ))}
      {result ? <Text>{result}</Text> : null}

      <Button
        label={t('subscription.loadPlans')}
        variant="secondary"
        onPress={() => void loadPlans()}
      />
      <Button
        label={t('subscription.buyMonthly')}
        variant="secondary"
        onPress={() => void purchase('monthly')}
      />
      <Button
        label={t('subscription.buyAnnual')}
        variant="secondary"
        onPress={() => void purchase('annual')}
      />
      <Button
        label={t('subscription.restore')}
        variant="secondary"
        onPress={() => void restore()}
      />

      <Button
        label={t('subscription.shortenTrial')}
        variant="secondary"
        disabled={trial === null}
        onPress={() => shorten(SHORT_TRIAL_MINUTES)}
      />
      <Button
        label={t('subscription.trialEndsTomorrow')}
        variant="secondary"
        disabled={trial === null}
        onPress={() => shorten(TOMORROW_TRIAL_MINUTES)}
      />
      {original ? (
        <Button label={t('subscription.restoreTrial')} variant="secondary" onPress={restoreTrial} />
      ) : null}

      {fake ? (
        <>
          <Button
            label={t('subscription.fakeUnlink')}
            variant="secondary"
            onPress={() => fake.unlink()}
          />
          <Button
            label={t('subscription.fakeClear')}
            variant="secondary"
            onPress={() => fake.clear()}
          />
        </>
      ) : null}

      {variant.environment === 'development' && variant.revenueCatApiKey !== null ? (
        <Button
          label={
            subscription.kind === 'fake'
              ? t('subscription.useTestStore')
              : t('subscription.useFake')
          }
          variant="secondary"
          onPress={() => switchTo(subscription.kind === 'fake' ? 'revenuecat' : 'fake')}
        />
      ) : null}
    </>
  );
}
