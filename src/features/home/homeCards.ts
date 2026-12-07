import type { Repositories, UserCompulsion } from '@/data/repositories';
import type { Catalog } from '@/domain/catalog';
import { getCompulsionDefinition } from '@/domain/compulsion';
import { getDailyLimitToday } from '@/domain/dailyLimit';
import { toDayKey } from '@/domain/day';
import { getMilestoneDays } from '@/domain/milestones';
import { getBreakDayKeys } from '@/features/milestones/milestoneData';
import {
  getAbstinenceOverview,
  getModerationOverview,
  type AbstinenceOverview,
  type StreakOverview,
} from '@/domain/overview';

export type HomeCard =
  | { kind: 'abstinence'; compulsion: UserCompulsion; overview: AbstinenceOverview }
  /** Pausada (spec 05, 5.3): card pequeno, com os dias guardados e "Ver os planos". */
  | { kind: 'paused'; compulsion: UserCompulsion; overview: StreakOverview }
  | {
      kind: 'moderation';
      compulsion: UserCompulsion;
      overview: StreakOverview;
      packageNames: string[];
      dailyLimitMinutes: number;
    };

/**
 * Um card por compulsão, na ordem em que foram escolhidas (spec 02, seção
 * 4.5): a ordem de inserção, que o repositório devolve. O próximo marco sai
 * dos dias do catálogo (spec 04, 4.2). A pausada ganha um card pequeno, com a
 * streak congelada (spec 05, 5.3).
 */
export function loadHomeCards(repositories: Repositories, catalog: Catalog, now: Date): HomeCard[] {
  return repositories.compulsions.list().map((compulsion): HomeCard => {
    if (compulsion.status === 'paused') {
      return {
        kind: 'paused',
        compulsion,
        overview: getModerationOverview({
          startedAt: compulsion.startedAt,
          failedDayKeys: getBreakDayKeys(repositories, compulsion),
          milestoneDays: getMilestoneDays(catalog, compulsion.type),
          now,
          pauses: repositories.compulsions.listPauses(compulsion.id),
        }),
      };
    }
    if (getCompulsionDefinition(compulsion.type).mechanic === 'abstinence') {
      return {
        kind: 'abstinence',
        compulsion,
        overview: getAbstinenceOverview({
          startedAt: compulsion.startedAt,
          checkIns: repositories.checkIns.listByCompulsion(compulsion.id),
          relapses: repositories.relapses.listByCompulsion(compulsion.id),
          milestoneDays: getMilestoneDays(catalog, compulsion.type),
          now,
        }),
      };
    }
    return {
      kind: 'moderation',
      compulsion,
      overview: getModerationOverview({
        startedAt: compulsion.startedAt,
        failedDayKeys: repositories.dayStates.listFailedDayKeys(compulsion.id),
        milestoneDays: getMilestoneDays(catalog, compulsion.type),
        now,
        pauses: repositories.compulsions.listPauses(compulsion.id),
      }),
      packageNames: repositories.monitoredApps
        .listByCompulsion(compulsion.id)
        .map((app) => app.packageName),
      // O limite em vigor: no dia de um aumento, ainda o antigo.
      dailyLimitMinutes: getDailyLimitToday(compulsion, toDayKey(now)) ?? 0,
    };
  });
}
