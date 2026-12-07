import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppState } from 'react-native';

import { getRepositories } from '@/data/bootstrap';
import { dataChanges } from '@/data/changes';
import { startOfNextDay } from '@/domain/day';
import { getAppCatalogService } from '@/features/content/useCatalog';
import { Button, EmptyState, Screen, Text } from '@/ui';

import { AbstinenceCard } from './AbstinenceCard';
import { loadHomeCards } from './homeCards';
import { ModerationCard } from './ModerationCard';
import { PausedCard } from './PausedCard';
import { ProtectionNotice } from './ProtectionNotice';
import { TrialDaysLeft } from './TrialDaysLeft';

function load() {
  const now = new Date();
  const catalog = getAppCatalogService().current().catalog;
  return { now, cards: loadHomeCards(getRepositories(), catalog, now) };
}

/**
 * Tela Início (spec 02, seção 4.5; doc 01, seção 6.1). Recarrega ao ganhar o
 * foco (volta do Perfil ou das permissões), ao voltar do segundo plano, à
 * meia-noite e depois de cada gravação no banco. A última cobre o que a
 * sincronização importa do nativo, que termina depois de a tela ter lido (uma
 * resposta dada na notificação, M10). A área da streak de cada card abre a
 * aba Progresso filtrada (spec 04, 5.4).
 */
export function HomeScreen() {
  const { t } = useTranslation(['home', 'tabs']);
  const [snapshot, setSnapshot] = useState(load);
  const refresh = useCallback(() => setSnapshot(load()), []);

  useFocusEffect(refresh);

  useEffect(() => dataChanges.subscribe(refresh), [refresh]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  useEffect(() => {
    const timer = setTimeout(refresh, startOfNextDay(snapshot.now).getTime() - Date.now());
    return () => clearTimeout(timer);
  }, [snapshot.now, refresh]);

  return (
    <Screen edges={['top']}>
      <Text variant="title">{t('tabs:home')}</Text>
      <TrialDaysLeft now={snapshot.now} />
      <Button
        testID="home-emergency"
        label={t('emergency')}
        onPress={() => router.push({ pathname: '/emergency', params: { source: 'home' } })}
      />
      <ProtectionNotice />
      {snapshot.cards.length === 0 ? (
        <EmptyState
          testID="home-empty"
          title={t('empty.title')}
          description={t('empty.description')}
          action={{ label: t('empty.action'), onPress: () => router.navigate('/profile') }}
        />
      ) : (
        snapshot.cards.map((card) =>
          card.kind === 'paused' ? (
            <PausedCard
              key={card.compulsion.id}
              type={card.compulsion.type}
              streakDays={card.overview.streakDays}
            />
          ) : card.kind === 'abstinence' ? (
            <AbstinenceCard
              key={card.compulsion.id}
              compulsion={card.compulsion}
              overview={card.overview}
              onChange={refresh}
            />
          ) : (
            <ModerationCard
              key={card.compulsion.id}
              overview={card.overview}
              packageNames={card.packageNames}
              dailyLimitMinutes={card.dailyLimitMinutes}
              loadedAt={snapshot.now}
            />
          ),
        )
      )}
    </Screen>
  );
}
