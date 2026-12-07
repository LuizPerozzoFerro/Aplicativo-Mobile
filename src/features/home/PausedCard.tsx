import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import type { CompulsionType } from '@/domain/compulsion';
import { Button, Card, Text } from '@/ui';

/**
 * Card pequeno da compulsão pausada (spec 05, 5.3): "Pausada", os dias
 * guardados da streak (congelada) e "Ver os planos". Ao assinar, ela volta a
 * contar de onde parou.
 */
export function PausedCard({ type, streakDays }: { type: CompulsionType; streakDays: number }) {
  const { t } = useTranslation(['home', 'common', 'subscription']);
  return (
    <Card testID={`home-card-${type}-paused`}>
      <Text variant="heading">
        {type === 'pornography'
          ? t('common:compulsions.pornography')
          : t('common:compulsions.short_videos')}
      </Text>
      <Text variant="bodyStrong">{t('paused.status')}</Text>
      <Text>{t('paused.days', { count: streakDays })}</Text>
      <Text color="textMuted">{t('paused.body')}</Text>
      <Button
        testID={`home-card-${type}-plans`}
        label={t('subscription:lock.seePlans')}
        variant="secondary"
        onPress={() => router.push('/plans')}
      />
    </Card>
  );
}
