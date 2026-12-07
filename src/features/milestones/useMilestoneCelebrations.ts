import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { AppState } from 'react-native';

import { getRepositories } from '@/data/bootstrap';
import { dataChanges } from '@/data/changes';
import { startOfNextDay } from '@/domain/day';
import { getAppCatalogService } from '@/features/content/useCatalog';
import { getAppMonitoringSync } from '@/features/monitoring/useMonitoringSync';
import { applyPlanOnOpen } from '@/features/plan/planOnOpen';
import { getAppPremiumTracker } from '@/features/plan/usePremium';

import { loadCelebrations, reconcileMilestones } from './milestoneData';
import { waitAtMost } from './waitAtMost';

/**
 * Quanto a conferência espera a importação do nativo, no máximo. Normalmente
 * leva menos de 1 s; o limite só evita ficar presa se o nativo não responder.
 */
export const IMPORT_WAIT_MS = 5_000;

/**
 * Enquanto as abas estão à vista, mantém os alcances de marco em dia e abre a
 * celebração quando houver alcance não celebrado (spec 04, 5.3): ao abrir o
 * app, ao voltar do segundo plano, à meia-noite e depois de cada gravação (uma
 * quebra importada do nativo, um catálogo novo). Fora das abas (onboarding,
 * emergência, outra tela por cima) não abre nada; ao voltar, confere de novo.
 *
 * **Ordem (roteiro da Fase 5, bloco C, 30/11/2026):** cada conferência espera a
 * sincronização do monitoramento, que importa a fila do nativo. Uma quebra feita
 * com o app fechado ("Tive uma recaída" na notificação, dia reprovado na tela de
 * interrupção) só existe nessa fila; conferir antes dela via uma sequência que
 * já tinha terminado e abria a celebração de um marco que não foi alcançado.
 * Como proteção extra, logo antes de abrir a tela, os alcances que já não são
 * da sequência atual são marcados como celebrados, sem a tela. A espera tem limite
 * (`IMPORT_WAIT_MS`): se a sincronização falhar, segue na hora; se demorar
 * demais, segue sem ela.
 *
 * **Plano (spec 05, 5.3 e 5.4):** antes dos marcos, a mesma conferência aplica
 * o plano às compulsões (pausa os vídeos curtos no gratuito, retoma no teste e
 * no Premium) e abre a tela de transição na primeira vez depois de um fim. A
 * transição vem antes da celebração; a celebração aparece ao voltar às abas.
 * Também confere no instante do fim do teste, se o app estiver aberto.
 */
/** Fim do teste guardado; null sem teste ou se o banco não responder. */
function trialEndsAt(): Date | null {
  try {
    return getRepositories().settings.getTrial()?.endsAt ?? null;
  } catch {
    return null;
  }
}

/** Próxima conferência marcada: a meia-noite ou o fim do teste, o que vier antes. */
export function nextCheckAt(trialEndsAt: Date | null, now = new Date()): number {
  const midnight = startOfNextDay(now).getTime();
  const end = trialEndsAt?.getTime() ?? Infinity;
  return end > now.getTime() ? Math.min(midnight, end + 1_000) : midnight;
}

export function useMilestoneCelebrations(): void {
  useFocusEffect(
    useCallback(() => {
      let focused = true;
      let busy = false;
      let opened = false;
      const check = async () => {
        // A conferência grava, a gravação avisa `dataChanges` e chama de novo: só uma por vez.
        if (busy || opened) return;
        busy = true;
        try {
          // Rodada em andamento ou uma nova: resolve depois da importação (nunca rejeita).
          // Com limite: se o nativo não responder, segue sem a importação, só com a
          // proteção da sequência atual (abaixo), em vez de ficar presa para sempre.
          await waitAtMost(getAppMonitoringSync().sync(), IMPORT_WAIT_MS);
          if (!focused) return;
          // Último estado do Premium: espera a primeira resposta, com o mesmo limite.
          const premium = getAppPremiumTracker();
          await waitAtMost(premium.knownPremiumActive(), IMPORT_WAIT_MS);
          if (!focused) return;
          const repositories = getRepositories();
          const now = new Date();
          if (applyPlanOnOpen(repositories, premium.current(), now).transition) {
            opened = true;
            router.push('/transition');
            return;
          }
          const catalog = getAppCatalogService().current().catalog;
          reconcileMilestones(repositories, catalog, now);
          const { celebrations, stale } = loadCelebrations(repositories, catalog, now);
          if (stale.length > 0) repositories.milestoneReaches.markCelebrated(stale);
          if (celebrations.length > 0) {
            opened = true;
            router.push('/celebration');
          }
        } catch {
          // Falha aqui não pode derrubar o app: tenta de novo na próxima vez.
        } finally {
          busy = false;
        }
      };

      void check();
      const unsubscribe = dataChanges.subscribe(() => void check());
      const app = AppState.addEventListener('change', (state) => {
        if (state === 'active') void check();
      });
      let timer: ReturnType<typeof setTimeout>;
      const scheduleNext = () => {
        timer = setTimeout(
          () => {
            void check();
            scheduleNext();
          },
          nextCheckAt(trialEndsAt()) - Date.now(),
        );
      };
      scheduleNext();
      return () => {
        focused = false;
        unsubscribe();
        app.remove();
        clearTimeout(timer);
      };
    }, []),
  );
}
