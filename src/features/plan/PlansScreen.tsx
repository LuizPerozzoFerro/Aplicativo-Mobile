import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Linking, Pressable, StyleSheet, View } from 'react-native';

import { variant } from '@/config/variant';
import { getAnnualSavingsPercent, getDefaultOfferPeriod } from '@/domain/subscriptionOffer';
import {
  getSubscription,
  SubscriptionError,
  type SubscriptionFailure,
  type SubscriptionPeriod,
  type SubscriptionPlan,
} from '@/subscription';
import { Button, Card, EmptyState, Screen, Text, useTheme } from '@/ui';

import { usePremium } from './usePremium';
import { useSubscriptionActions, type SubscriptionMessage } from './useSubscriptionActions';

type PlansLoad =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly plans: readonly SubscriptionPlan[] }
  | { readonly status: 'error'; readonly reason: SubscriptionFailure };

/**
 * Tela de assinatura (spec 05, 5.5). Preços sempre da loja, já formatados; o
 * anual vem pré-selecionado, com o total por ano em destaque e o equivalente
 * por mês como texto secundário (política de assinaturas do Google Play: o
 * anual não pode aparecer principalmente em custo mensal). Os textos de
 * renovação, cobrança e cancelamento ficam visíveis sem nenhum toque a mais.
 */
export function PlansScreen() {
  const { t } = useTranslation('subscription');
  const theme = useTheme();
  const premium = usePremium().premium;
  const actions = useSubscriptionActions();
  const [load, setLoad] = useState<PlansLoad>({ status: 'loading' });
  const [selected, setSelected] = useState<SubscriptionPeriod | null>(null);

  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => {
    setLoad({ status: 'loading' });
    setAttempt((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;
    getSubscription()
      .getPlans()
      .then(
        (plans) => {
          if (!active) return;
          setLoad({ status: 'ready', plans });
          setSelected((current) => current ?? getDefaultOfferPeriod(plans));
        },
        (error: unknown) => {
          if (!active) return;
          setLoad({
            status: 'error',
            reason: error instanceof SubscriptionError ? error.reason : 'unknown',
          });
        },
      );
    return () => {
      active = false;
    };
  }, [attempt]);

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (actions.purchased) {
    return (
      <Screen>
        <EmptyState
          title={t('plans.success.title')}
          description={t('plans.success.description')}
          action={{ label: t('plans.success.action'), onPress: close }}
          testID="plans-success"
        />
      </Screen>
    );
  }

  if (premium?.active) {
    return (
      <Screen>
        <EmptyState title={t('plans.active.title')} description={t('plans.active.description')} />
        <Button
          label={t('status.manage')}
          variant="secondary"
          onPress={() => void actions.manage()}
        />
        <Message message={actions.message} />
        <Button label={t('plans.notNow')} variant="text" onPress={close} />
      </Screen>
    );
  }

  const plans = load.status === 'ready' ? load.plans : [];
  const annual = plans.find((plan) => plan.period === 'annual');
  const monthly = plans.find((plan) => plan.period === 'monthly');
  const chosen = plans.find((plan) => plan.period === selected) ?? null;
  const savings = getAnnualSavingsPercent(plans);
  const busy = actions.busy !== null;

  return (
    <Screen testID="plans-screen">
      <View style={{ gap: theme.spacing.sm }}>
        <Text variant="title">{t('plans.title')}</Text>
        <Text color="textMuted">{t('plans.intro')}</Text>
      </View>

      <Card>
        <Text variant="heading">{t('plans.benefits.title')}</Text>
        <Benefit text={t('plans.benefits.alerts')} />
        <Benefit text={t('plans.benefits.reminders')} />
        <Benefit text={t('plans.benefits.shortVideos')} />
        <Benefit text={t('plans.benefits.milestones')} />
        <Benefit text={t('plans.benefits.stats')} />
      </Card>

      {load.status === 'loading' ? (
        <View
          style={{ alignItems: 'center', gap: theme.spacing.md, paddingVertical: theme.spacing.xl }}
          accessible
          accessibilityLabel={t('plans.loading')}
          accessibilityLiveRegion="polite"
        >
          <ActivityIndicator color={theme.colors.primary} />
          <Text color="textMuted">{t('plans.loading')}</Text>
        </View>
      ) : load.status === 'error' ? (
        <PlansError reason={load.reason} onRetry={retry} />
      ) : (
        <View style={{ gap: theme.spacing.md }} accessibilityRole="radiogroup">
          <Text variant="heading">{t('plans.choose')}</Text>
          {annual ? (
            <PlanOption
              selected={selected === 'annual'}
              disabled={busy}
              onPress={() => setSelected('annual')}
              name={t('plans.annual.name')}
              price={t('plans.annual.price', { price: annual.priceLabel })}
              details={[
                annual.pricePerMonthLabel === null
                  ? null
                  : t('plans.annual.perMonth', { price: annual.pricePerMonthLabel }),
                savings === null
                  ? null
                  : monthly?.pricePerYearLabel
                    ? t('plans.annual.savingsWithAmount', {
                        percent: savings,
                        amount: monthly.pricePerYearLabel,
                      })
                    : t('plans.annual.savings', { percent: savings }),
              ]}
              testID="plan-annual"
            />
          ) : null}
          {monthly ? (
            <PlanOption
              selected={selected === 'monthly'}
              disabled={busy}
              onPress={() => setSelected('monthly')}
              name={t('plans.monthly.name')}
              price={t('plans.monthly.price', { price: monthly.priceLabel })}
              details={[]}
              testID="plan-monthly"
            />
          ) : null}

          {chosen ? (
            <>
              <View style={{ gap: theme.spacing.sm }} testID="plans-terms">
                <Text variant="caption">
                  {chosen.period === 'annual'
                    ? t('plans.terms.annual', { price: chosen.priceLabel })
                    : t('plans.terms.monthly', { price: chosen.priceLabel })}
                </Text>
                <Text variant="caption">{t('plans.terms.billing')}</Text>
                <Text variant="caption">{t('plans.terms.cancel')}</Text>
              </View>
              <Button
                label={
                  actions.busy === 'purchase'
                    ? t('plans.opening')
                    : chosen.period === 'annual'
                      ? t('plans.subscribeAnnual')
                      : t('plans.subscribeMonthly')
                }
                disabled={busy}
                onPress={() => void actions.purchase(chosen.period)}
              />
            </>
          ) : null}
        </View>
      )}

      <Message message={actions.message} />

      <Text color="textMuted">{t('plans.free')}</Text>

      <View style={{ gap: theme.spacing.xs }}>
        <Button
          label={actions.busy === 'restore' ? t('plans.restoring') : t('plans.restore')}
          variant="secondary"
          disabled={busy}
          onPress={() => void actions.restore()}
        />
        <LegalLink label={t('plans.legal.terms')} url={variant.termsUrl} />
        <LegalLink label={t('plans.legal.privacy')} url={variant.privacyPolicyUrl} />
        <Button label={t('plans.notNow')} variant="text" onPress={close} />
      </View>
    </Screen>
  );
}

function Benefit({ text }: { text: string }) {
  const theme = useTheme();
  return (
    <View style={styles.benefit}>
      <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
      <Text style={styles.benefitText}>{text}</Text>
    </View>
  );
}

/**
 * Um plano para escolher (só um por vez): o leitor de tela anuncia como opção
 * de rádio, com o preço e os detalhes. Selecionado e não selecionado diferem no
 * círculo (cheio ou vazio) e na borda, não só na cor.
 */
function PlanOption({
  name,
  price,
  details,
  selected,
  disabled,
  onPress,
  testID,
}: {
  name: string;
  price: string;
  details: readonly (string | null)[];
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
  testID: string;
}) {
  const theme = useTheme();
  const lines = details.filter((line): line is string => line !== null);
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={[name, price, ...lines].join(', ')}
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.option,
        {
          gap: theme.spacing.md,
          padding: theme.spacing.lg,
          minHeight: theme.minTouchTarget,
          borderRadius: theme.radii.md,
          backgroundColor: theme.colors.surface,
          borderColor: selected ? theme.colors.primary : theme.colors.outline,
          borderWidth: selected ? 2 : StyleSheet.hairlineWidth * 2,
        },
        (pressed || disabled) && { opacity: disabled ? 0.45 : 0.75 },
      ]}
    >
      <View
        style={[
          styles.radio,
          { borderColor: selected ? theme.colors.primary : theme.colors.outline },
        ]}
      >
        {selected ? (
          <View style={[styles.radioDot, { backgroundColor: theme.colors.primary }]} />
        ) : null}
      </View>
      <View style={{ flex: 1, gap: theme.spacing.xs }}>
        <Text variant="bodyStrong">{name}</Text>
        <Text variant="heading">{price}</Text>
        {lines.map((line) => (
          <Text key={line} variant="caption" color="textMuted">
            {line}
          </Text>
        ))}
      </View>
    </Pressable>
  );
}

function PlansError({ reason, onRetry }: { reason: SubscriptionFailure; onRetry: () => void }) {
  const { t } = useTranslation('subscription');
  const texts =
    reason === 'network'
      ? {
          title: t('plans.errors.offline.title'),
          description: t('plans.errors.offline.description'),
        }
      : reason === 'unavailable'
        ? {
            title: t('plans.errors.unavailable.title'),
            description: t('plans.errors.unavailable.description'),
          }
        : {
            title: t('plans.errors.store.title'),
            description: t('plans.errors.store.description'),
          };
  return (
    <EmptyState
      title={texts.title}
      description={texts.description}
      action={{ label: t('plans.retry'), onPress: onRetry }}
      testID="plans-error"
    />
  );
}

/** Aviso depois de uma ação, anunciado pelo leitor de tela assim que aparece. */
export function Message({ message }: { message: SubscriptionMessage | null }) {
  if (message === null) return null;
  return (
    <Text
      accessibilityLiveRegion="polite"
      color={message.tone === 'error' ? 'danger' : 'text'}
      testID="subscription-message"
    >
      {message.text}
    </Text>
  );
}

/** Link para um documento legal; sem endereço (até a Fase 7), "Em preparação". */
function LegalLink({ label, url }: { label: string; url: string | null }) {
  const { t } = useTranslation('subscription');
  if (url === null) {
    return (
      <Text variant="caption" color="textMuted" style={{ textAlign: 'center' }}>
        {t('plans.legal.pending', { label })}
      </Text>
    );
  }
  return <Button label={label} variant="text" onPress={() => void Linking.openURL(url)} />;
}

const styles = StyleSheet.create({
  benefit: { flexDirection: 'row', gap: 12 },
  benefitText: { flex: 1 },
  // Centro da primeira linha do texto (altura de linha 24).
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 8 },
  option: { flexDirection: 'row', alignItems: 'center' },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: { width: 12, height: 12, borderRadius: 6 },
});
