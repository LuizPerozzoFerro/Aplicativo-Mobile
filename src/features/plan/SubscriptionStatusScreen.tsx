import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { getTrialDaysLeft } from '@/domain/plan';
import { formatDate } from '@/i18n/format';
import { Button, Card, Screen, Text, useTheme } from '@/ui';

import { Message } from './PlansScreen';
import { usePlanSummary, type PlanSummary } from './usePlanSummary';
import { useSubscriptionActions } from './useSubscriptionActions';

/**
 * Perfil → Assinatura (spec 05, 5.6): o plano atual (teste com os dias
 * restantes, Premium com a próxima renovação, gratuito), "Ver os planos",
 * "Restaurar compras" e "Gerenciar assinatura" (área de assinaturas do Google
 * Play).
 */
export function SubscriptionStatusScreen() {
  const { t } = useTranslation(['subscription', 'common']);
  const theme = useTheme();
  const summary = usePlanSummary();
  const actions = useSubscriptionActions();
  const current = useCurrentPlanTexts(summary);

  return (
    <Screen testID="subscription-status">
      <Text variant="title">{t('status.title')}</Text>

      <Card>
        <Text variant="caption" color="textMuted">
          {t('status.current')}
        </Text>
        <Text variant="heading">{current.name}</Text>
        {current.detail ? <Text>{current.detail}</Text> : null}
        {current.note ? <Text color="textMuted">{current.note}</Text> : null}
        {summary.stale ? (
          <Text variant="caption" color="textMuted">
            {t('status.stale')}
          </Text>
        ) : null}
      </Card>

      <View style={{ gap: theme.spacing.sm }}>
        {summary.state === 'premium' ? null : (
          <Button label={t('status.seePlans')} onPress={() => router.push('/plans')} />
        )}
        <Button
          label={actions.busy === 'restore' ? t('plans.restoring') : t('plans.restore')}
          variant="secondary"
          disabled={actions.busy !== null}
          onPress={() => void actions.restore()}
        />
        <Button
          label={t('status.manage')}
          variant="secondary"
          onPress={() => void actions.manage()}
        />
      </View>

      <Message message={actions.message} />

      <Button label={t('common:actions.back')} variant="text" onPress={() => router.back()} />
    </Screen>
  );
}

/** Nome do plano, a linha de datas e a observação, já traduzidos. */
function useCurrentPlanTexts(summary: PlanSummary): {
  name: string;
  detail: string | null;
  note: string | null;
} {
  const { t } = useTranslation('subscription');
  const date = (value: Date) => formatDate(value, { dateStyle: 'long' });

  if (summary.state === 'premium') {
    const expiresAt = summary.premium?.expiresAt ?? null;
    return {
      name: t('status.premium.name'),
      detail:
        expiresAt === null
          ? t('status.premium.active')
          : summary.premium?.willRenew
            ? t('status.premium.renews', { date: date(expiresAt) })
            : t('status.premium.ends', { date: date(expiresAt) }),
      note: null,
    };
  }
  if (summary.state === 'trial' && summary.trial !== null) {
    const daysLeft = getTrialDaysLeft(summary.trial, summary.now) ?? 0;
    return {
      name: t('status.trial.name'),
      detail: t('status.trial.daysLeft', { count: daysLeft, date: date(summary.trial.endsAt) }),
      note: t('status.trial.note'),
    };
  }
  return { name: t('status.free.name'), detail: null, note: t('status.free.note') };
}

/** Nome curto do plano atual (subtítulo do item no Perfil). */
export function usePlanName(): string {
  const { t } = useTranslation('subscription');
  const { state } = usePlanSummary();
  const names = {
    trial: t('status.trial.name'),
    premium: t('status.premium.name'),
    free: t('status.free.name'),
  } satisfies Record<PlanSummary['state'], string>;
  return names[state];
}
