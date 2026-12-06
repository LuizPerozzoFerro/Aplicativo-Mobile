import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button, Card, Text } from '@/ui';

/**
 * Cadeado de um recurso do Premium no gratuito (spec 05, 5.1): o título do que
 * está fechado, "Disponível no Premium" e o botão para a tela de assinatura.
 */
export function PremiumLock({ title, testID }: { title?: string; testID?: string }) {
  const { t } = useTranslation('subscription');
  return (
    <Card testID={testID}>
      {title ? <Text variant="heading">{title}</Text> : null}
      <Text>{t('lock.available')}</Text>
      <Button
        testID={testID ? `${testID}-plans` : undefined}
        label={t('lock.seePlans')}
        onPress={() => router.push('/plans')}
      />
    </Card>
  );
}
