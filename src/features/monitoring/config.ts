import type { Repositories, UserCompulsion } from '@/data/repositories';
import type { Catalog } from '@/domain/catalog';
import { getCompulsionDefinition } from '@/domain/compulsion';
import { getDailyLimitToday } from '@/domain/dailyLimit';
import { addCalendarDays, startOfDay, toDayKey } from '@/domain/day';
import { getMilestoneDays, getStreakSegments } from '@/domain/milestones';
import { getPreventiveStartMinutes, RISK_APP_DAILY_LIMIT_MINUTES } from '@/domain/monitoring';
import { FREE_MILESTONE_MAX_DAY, getPlanAccess, getPlanState } from '@/domain/plan';
import { getRestartDayKeys, type RestartInput } from '@/domain/restart';
import { getCalendarStreakBase } from '@/domain/streak';
import { parseTimeRange, type TimeRange } from '@/domain/timeRange';
import { WEEKDAYS, isEmotion, isWeekday, type Emotion, type Weekday } from '@/domain/triggers';
import {
  MONITORING_CONFIG_VERSION,
  asTargetId,
  type ModerationRuleConfig,
  type MonitoringCompulsionConfig,
  type MonitoringConfig,
  type MonitoringTexts,
  type RiskAppRuleConfig,
} from '@/monitoring';

// Configuração enviada ao nativo (spec 03, seção 4.2), montada do banco. O JS
// é a fonte da configuração e do histórico; o nativo só executa as regras do
// momento com o que recebe aqui.

function compulsionConfig(
  repositories: Repositories,
  compulsion: UserCompulsion,
  catalog: Catalog,
  now: Date,
): MonitoringCompulsionConfig {
  const abstinence = getCompulsionDefinition(compulsion.type).mechanic === 'abstinence';
  const eventDayKeys = abstinence
    ? repositories.relapses.listByCompulsion(compulsion.id).map((relapse) => relapse.dayKey)
    : repositories.dayStates.listFailedDayKeys(compulsion.id);
  // listByCompulsion vem em ordem de dia: o último é o mais recente.
  const lastCheckIn = abstinence
    ? repositories.checkIns.listByCompulsion(compulsion.id).at(-1)
    : undefined;
  const history = {
    startedAt: compulsion.startedAt,
    eventDayKeys,
    now,
    pauses: repositories.compulsions.listPauses(compulsion.id),
  };
  // O nativo conta só dias de calendário: depois de uma pausa, a base vai andada
  // pelos dias pausados, e o recomeço dela já passou (spec 05, 5.3).
  const nativeBase = getCalendarStreakBase(history);
  const initialDays = compulsion.initialStreakDays ?? 0;
  const celebrated = repositories.milestoneReaches
    .listByCompulsion(compulsion.id)
    .filter((reach) => reach.celebratedAt !== null)
    .map((reach) => reach.reachedOn)
    .sort();
  return {
    id: compulsion.id,
    type: compulsion.type,
    streakBaseDayKey: toDayKey(nativeBase.base),
    checkInAnsweredDayKey: lastCheckIn?.dayKey ?? null,
    // Notificação de marco no nativo (spec 04, 4.3, 5.5 e 5.10).
    streakBaseIsBreak:
      !nativeBase.shifted && (getStreakSegments(history).at(-1)?.baseIsBreak ?? false),
    milestoneDays: [...getMilestoneDays(catalog, compulsion.type)],
    milestoneQuietUntilDayKey:
      initialDays > 0
        ? toDayKey(addCalendarDays(startOfDay(compulsion.startedAt), initialDays))
        : null,
    milestoneCelebratedOnDayKey: celebrated.at(-1) ?? null,
  };
}

/** Abstinência: recaídas, com o dia em que foram registradas. Moderação: dias reprovados. */
function restartInput(repositories: Repositories, compulsion: UserCompulsion): RestartInput {
  const breaks =
    getCompulsionDefinition(compulsion.type).mechanic === 'abstinence'
      ? repositories.relapses.listByCompulsion(compulsion.id).map((relapse) => ({
          dayKey: relapse.dayKey,
          recordedOnDayKey: toDayKey(relapse.recordedAt),
        }))
      : repositories.dayStates.listFailedDayKeys(compulsion.id).map((dayKey) => ({
          dayKey,
          recordedOnDayKey: dayKey,
        }));
  return { startedAt: compulsion.startedAt, breaks };
}

/**
 * Compulsões ativas e as regras de uso delas: base da configuração e do que faz
 * falta. `premium`: o último estado conhecido do Premium (spec 05, 4.2). No
 * gratuito não há monitoramento (5.1): nenhuma regra de uso, e o serviço fica
 * desligado.
 */
export function buildUsageRules(repositories: Repositories, now: Date, premium: boolean) {
  // Compulsão pausada não tem regras nem notificações.
  const active = repositories.compulsions.list().filter((item) => item.status === 'active');
  const state = getPlanState({
    trial: repositories.settings.getTrial(),
    premiumActive: premium,
    now,
  });
  if (!getPlanAccess(state).monitoring) {
    return { compulsions: active, moderationRules: [], riskAppRules: [] };
  }

  const moderationRules: ModerationRuleConfig[] = [];
  const riskAppRules: RiskAppRuleConfig[] = [];
  for (const compulsion of active) {
    const apps = repositories.monitoredApps.listByCompulsion(compulsion.id);
    if (getCompulsionDefinition(compulsion.type).mechanic === 'moderation') {
      const targetIds = apps
        .filter((app) => app.role === 'short_video')
        .map((app) => asTargetId(app.packageName));
      // Sem apps ou sem limite, não há o que medir.
      if (targetIds.length > 0 && compulsion.dailyLimitMinutes !== null) {
        const dayKey = toDayKey(now);
        const today = getDailyLimitToday(compulsion, dayKey);
        moderationRules.push({
          compulsionId: compulsion.id,
          targetIds,
          dailyLimitMinutes: compulsion.dailyLimitMinutes,
          limitToday:
            today !== null && today !== compulsion.dailyLimitMinutes
              ? { dayKey, minutes: today }
              : null,
        });
      }
    } else {
      for (const app of apps.filter((item) => item.role === 'risk')) {
        riskAppRules.push({
          compulsionId: compulsion.id,
          targetId: asTargetId(app.packageName),
          dailyLimitMinutes: RISK_APP_DAILY_LIMIT_MINUTES,
          // Tela de interrupção só onde o usuário declarou consumir (doc 01, 6.5.6).
          interruption: app.declaredConsumption === true,
        });
      }
    }
  }

  return { compulsions: active, moderationRules, riskAppRules };
}

export function buildMonitoringConfig(
  repositories: Repositories,
  catalog: Catalog,
  texts: MonitoringTexts,
  now: Date,
  links: MonitoringConfig['links'],
  premium: boolean,
): MonitoringConfig {
  const {
    compulsions: active,
    moderationRules,
    riskAppRules,
  } = buildUsageRules(repositories, now, premium);

  const triggers = repositories.triggers.list();
  const ranges = triggers
    .filter((trigger) => trigger.kind === 'time')
    .map((trigger) => parseTimeRange(trigger.value))
    .filter((range): range is TimeRange => range !== null);
  const markedWeekdays = triggers
    .filter((trigger) => trigger.kind === 'weekday')
    .map((trigger) => Number(trigger.value))
    .filter(isWeekday);
  const emotions = triggers
    .filter((trigger) => trigger.kind === 'emotion')
    .map((trigger) => trigger.value)
    .filter(isEmotion);

  const abstinence = active.find(
    (compulsion) => getCompulsionDefinition(compulsion.type).mechanic === 'abstinence',
  );
  const hasAbstinence = abstinence !== undefined;

  return {
    version: MONITORING_CONFIG_VERSION,
    compulsions: active.map((compulsion) =>
      compulsionConfig(repositories, compulsion, catalog, now),
    ),
    moderationRules,
    riskAppRules,
    checkInMinutes: hasAbstinence ? repositories.settings.get().checkInMinutes : null,
    checkInCompulsionId: abstinence?.id ?? null,
    restartDayKeys: getRestartDayKeys(
      active.map((item) => restartInput(repositories, item)),
      now,
    ),
    links,
    preventive: {
      // Nenhum dia marcado vale como todos (spec 03, 5.4).
      weekdays: unique<Weekday>(markedWeekdays.length > 0 ? markedWeekdays : [...WEEKDAYS]).sort(
        (a, b) => a - b,
      ),
      startMinutes: getPreventiveStartMinutes(ranges),
      emotions: unique<Emotion>(emotions),
    },
    motivation: repositories.motivation.get()?.text ?? null,
    texts,
    // O nativo aplica o plano sozinho, com o app fechado (spec 05, 4.3).
    plan: {
      premium,
      trialEndsAt: repositories.settings.getTrial()?.endsAt.getTime() ?? null,
      freeMilestoneMaxDay: FREE_MILESTONE_MAX_DAY,
    },
  };
}

function unique<T>(values: readonly T[]): T[] {
  return [...new Set(values)];
}
