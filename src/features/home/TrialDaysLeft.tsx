import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

import { getPlanState, getTrialDaysLeft } from '@/domain/plan';
import { usePlanSummary } from '@/features/plan/usePlanSummary';
import { Text, useTheme } from '@/ui';

/**
 * Dias restantes do teste no Início, discretos (spec 05, 5.2), contados por dia
 * do calendário: "7 dias" no dia do onboarding e "termina hoje" no último.
 * `now` vem do Início, que relê à meia-noite. Abre Perfil → Assinatura.
 */
export function TrialDaysLeft({ now }: { now: Date }) {
  const { t } = useTranslation('home');
  const theme = useTheme();
  const { trial, premium } = usePlanSummary();
  const state = getPlanState({ trial, premiumActive: premium?.active ?? false, now });
  const days = state === 'trial' ? getTrialDaysLeft(trial, now) : null;
  if (days === null) return null;
  return (
    <Pressable
      testID="home-trial"
      accessibilityRole="button"
      accessibilityHint={t('trial.hint')}
      onPress={() => router.push('/subscription')}
      style={({ pressed }) => ({
        minHeight: theme.minTouchTarget,
        justifyContent: 'center',
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Text variant="caption" color="textMuted">
        {t('trial.daysLeft', { count: days })}
      </Text>
    </Pressable>
  );
}
