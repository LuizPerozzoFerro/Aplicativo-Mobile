import type { Repositories } from '@/data/repositories';
import type { Catalog } from '@/domain/catalog';
import { getProtectionNeeds } from '@/domain/protection';
import type { MonitoringConfig, MonitoringModule, MonitoringTexts } from '@/monitoring';

import { buildMonitoringConfig } from './config';

// Sincronização com o monitoramento (spec 03, 4.2 e 4.3): primeiro importa os
// eventos do nativo para o banco, depois envia a configuração montada do
// banco já atualizado. Uma rodada por vez: um pedido durante uma rodada faz
// uma rodada a mais no fim, nunca duas ao mesmo tempo.

export type MonitoringSyncDeps = {
  repositories: () => Repositories;
  /** Catálogo em uso: os dias dos marcos vão na configuração (spec 04, 5.10). */
  catalog: () => Catalog;
  target: () => MonitoringModule;
  texts: () => MonitoringTexts;
  links: () => MonitoringConfig['links'];
  /**
   * Último estado conhecido do Premium (spec 05, 4.2), esperando a primeira
   * resposta do serviço de assinatura: sem isso, quem assina seria rebaixado
   * por um instante a cada abertura do app depois do fim do teste.
   */
  premium: () => Promise<boolean>;
  now?: () => Date;
  /** O Android só deixa ligar o serviço com o app na tela. */
  isForeground?: () => boolean;
  /** Só a contagem e um texto fixo: nada de dados do usuário (CLAUDE.md, seção 9). */
  report?: (message: string) => void;
};

export type MonitoringSync = {
  /** Roda agora (ou logo depois da rodada em andamento). Resolve no fim. */
  sync(): Promise<void>;
};

export function createMonitoringSync({
  repositories,
  catalog,
  target,
  texts,
  links,
  premium,
  now = () => new Date(),
  isForeground = () => true,
  report = (message) => console.error(message),
}: MonitoringSyncDeps): MonitoringSync {
  let running: Promise<void> | null = null;
  let again = false;

  async function runOnce(): Promise<void> {
    const monitoring = target();
    const repos = repositories();
    const { events, invalidIds } = await monitoring.getPendingEvents();
    const handled =
      events.length > 0
        ? repos.monitoringEvents.importEvents(events)
        : { handledIds: [], failed: 0 };
    if (handled.failed > 0 || invalidIds.length > 0) {
      report(
        `Monitoramento: ${handled.failed} evento(s) sem efeito e ${invalidIds.length} malformado(s)`,
      );
    }
    // Só depois de gravar no banco o nativo pode apagar (spec 03, 4.3).
    const ids = [...handled.handledIds, ...invalidIds];
    if (ids.length > 0) await monitoring.acknowledgeEvents(ids);
    const config = buildMonitoringConfig(
      repos,
      catalog(),
      texts(),
      now(),
      links(),
      await premium(),
    );
    await monitoring.configure(config);
    await applyServiceState(monitoring, config, repos.settings.get().onboardingCompleted);
    await monitoring.checkProtection();
  }

  /**
   * Liga ao concluir o onboarding ou ao ganhar a permissão; desliga sem regra
   * (spec 03, 5.7), o que inclui o gratuito (spec 05, 5.1: nenhuma regra de uso).
   */
  async function applyServiceState(
    monitoring: MonitoringModule,
    config: MonitoringConfig,
    onboardingCompleted: boolean,
  ): Promise<void> {
    const service = await monitoring.getServiceStatus();
    if (!onboardingCompleted || !getProtectionNeeds(config).usageAccess) {
      if (service.active) await monitoring.stopMonitoring();
      return;
    }
    if (service.active && service.running) return;
    const { usageAccess } = await monitoring.getPermissionStatus();
    if (usageAccess === 'granted' && isForeground()) await monitoring.startMonitoring();
  }

  async function loop(): Promise<void> {
    do {
      again = false;
      try {
        await runOnce();
      } catch {
        // A próxima abertura do app ou gravação tenta de novo.
        report('Monitoramento: falha ao sincronizar');
      }
    } while (again);
  }

  return {
    sync() {
      if (running) {
        again = true;
        return running;
      }
      running = loop().finally(() => {
        running = null;
      });
      return running;
    },
  };
}
