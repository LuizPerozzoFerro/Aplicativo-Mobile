import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { getRepositories } from '@/data/bootstrap';
import { Button, Card, Screen, Text, useTheme } from '@/ui';

/** Uma linha da lista, com um marcador simples. */
function Item({ children }: { children: string }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing.sm }}>
      <View
        style={{
          width: 6,
          height: 6,
          marginTop: 9,
          borderRadius: 3,
          backgroundColor: theme.colors.textMuted,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text>{children}</Text>
      </View>
    </View>
  );
}

/**
 * Tela de transição (spec 05, 5.3): na primeira abertura depois do fim do teste
 * ou da assinatura, uma vez só. O que continua, o que muda (incluindo por que a
 * notificação permanente sumiu), "Ver os planos" e "Continuar no gratuito". Quem
 * só tinha vídeos curtos também vê "Ativar conteúdo adulto", que funciona no
 * gratuito. Fica vista ao abrir: voltar pelo sistema também conta.
 */
export function TransitionScreen() {
  const { t } = useTranslation('subscription');
  const theme = useTheme();
  const [compulsions] = useState(() => {
    const types = getRepositories()
      .compulsions.list()
      .map((compulsion) => compulsion.type);
    return { adult: types.includes('pornography'), shortVideos: types.includes('short_videos') };
  });

  useEffect(() => {
    getRepositories().settings.markPlanTransitionSeen(new Date());
  }, []);

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen testID="transition-screen">
      <Text variant="title">{t('transition.title')}</Text>
      <Text>{t('transition.intro')}</Text>
      <Card>
        <Text variant="heading">{t('transition.keeps.title')}</Text>
        {compulsions.adult ? <Item>{t('transition.keeps.adult')}</Item> : null}
        <Item>{t('transition.keeps.emergency')}</Item>
        {/* Só com conteúdo adulto: os vídeos curtos ficam pausados, sem outra contagem. */}
        {compulsions.adult ? <Item>{t('transition.keeps.milestones')}</Item> : null}
        <Item>{t('transition.keeps.history')}</Item>
      </Card>
      <Card>
        <Text variant="heading">{t('transition.changes.title')}</Text>
        <Item>{t('transition.changes.monitoring')}</Item>
        {compulsions.shortVideos ? <Item>{t('transition.changes.shortVideos')}</Item> : null}
        <Item>{t('transition.changes.premium')}</Item>
      </Card>
      {compulsions.adult ? null : <Text>{t('transition.onlyShortVideos')}</Text>}
      <View style={{ gap: theme.spacing.sm }}>
        <Button
          testID="transition-plans"
          label={t('transition.seePlans')}
          onPress={() => router.replace('/plans')}
        />
        {compulsions.adult ? null : (
          <Button
            testID="transition-activate-adult"
            label={t('transition.activateAdult')}
            variant="secondary"
            onPress={() =>
              router.replace({
                pathname: '/edit/add-compulsion',
                params: { type: 'pornography' },
              })
            }
          />
        )}
        <Button
          testID="transition-continue"
          label={t('transition.continueFree')}
          variant="text"
          onPress={leave}
        />
      </View>
    </Screen>
  );
}
