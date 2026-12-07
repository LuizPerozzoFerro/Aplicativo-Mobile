// Regras do plano (spec 05, 4.1, 4.2, 5.1 e 5.2; doc 01, 8.2 e 8.3): teste de
// 7 dias, Premium e gratuito, e o que cada um permite. Regras puras: quem chama
// lê o banco (o teste) e o serviço de assinatura (o Premium) e aplica o
// resultado nas telas e no nativo.
//
// Borda do dia: a meia-noite local (day.ts). O fim do teste é um instante
// (7 × 24 h depois de concluir o onboarding); os avisos e os dias restantes
// contam por dia do calendário.

import type { CompulsionType } from './compulsion';
import { addCalendarDays, calendarDaysBetween, startOfDay, toDayKey } from './day';
import { MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY } from './monitoring';
import { getPauseStartDayKey } from './pause';

/** Duração do teste: exatamente 7 × 24 horas (spec 05, 4.3). */
export const TRIAL_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

/** Até este dia, os marcos ficam abertos no gratuito (spec 05, 5.1). */
export const FREE_MILESTONE_MAX_DAY = 7;

/** Janela das estatísticas do gratuito, em dias, com hoje (spec 05, 5.1). */
export const FREE_STATS_WINDOW_DAYS = 7;

/**
 * Preventivas no dia do aviso e no dia do fim do teste: uma vaga a menos que o
 * normal, para a notificação do teste caber no limite de 6 (spec 05, 5.2).
 */
export const MAX_PREVENTIVE_ON_TRIAL_NOTICE_DAY = MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY - 1;

export const PLAN_STATES = ['trial', 'premium', 'free'] as const;
export type PlanState = (typeof PLAN_STATES)[number];

/** O teste guardado no aparelho (`settings.trial_started_at` e `trial_ends_at`). */
export type Trial = {
  readonly startedAt: Date;
  readonly endsAt: Date;
};

/** O teste que começa agora: termina 7 × 24 horas depois. */
export function createTrial(startedAt: Date): Trial {
  return { startedAt, endsAt: new Date(startedAt.getTime() + TRIAL_DURATION_MS) };
}

/**
 * Quem concluiu o onboarding e ainda não tem teste ganha um agora (spec 05,
 * 4.2): na primeira abertura da Fase 6, quem já usava o app. Durante o
 * onboarding, não: o teste começa no "Começar".
 */
export function needsTrialOnOpen(input: {
  readonly onboardingCompleted: boolean;
  readonly trialStartedAt: Date | null;
}): boolean {
  return input.onboardingCompleted && input.trialStartedAt === null;
}

/**
 * Ferramenta de teste (spec 05, 5.12): o teste que termina daqui a `minutes`
 * minutos, com a duração normal (o início fica 7 × 24 h antes do fim).
 */
export function shortenTrial(now: Date, minutes: number): Trial {
  const endsAt = new Date(now.getTime() + minutes * 60 * 1000);
  return { startedAt: new Date(endsAt.getTime() - TRIAL_DURATION_MS), endsAt };
}

/** O teste ainda vale neste instante (o fim é exclusivo). */
export function isTrialActive(trial: Trial | null, now: Date): boolean {
  return trial !== null && now.getTime() < trial.endsAt.getTime();
}

/**
 * Estado do plano (spec 05, 4.2). A assinatura ganha do teste: quem assina
 * durante o teste já é Premium. `premiumActive` é o último estado conhecido do
 * serviço de assinatura (sem internet, ele não rebaixa ninguém).
 */
export function getPlanState(input: {
  readonly trial: Trial | null;
  readonly premiumActive: boolean;
  readonly now: Date;
}): PlanState {
  if (input.premiumActive) return 'premium';
  return isTrialActive(input.trial, input.now) ? 'trial' : 'free';
}

/**
 * Dias de teste restantes no Início, por dia do calendário (spec 05, 5.2): 7
 * no dia do onboarding, 0 no último dia ("Termina hoje"). Null sem teste ou
 * com o teste já terminado.
 */
export function getTrialDaysLeft(trial: Trial | null, now: Date): number | null {
  if (!isTrialActive(trial, now) || trial === null) return null;
  return Math.max(0, calendarDaysBetween(startOfDay(now), startOfDay(trial.endsAt)));
}

/** Dias (AAAA-MM-DD) das duas notificações do teste (spec 05, 5.2 e 5.3). */
export type TrialNoticeDays = {
  /** Véspera do fim: "Seu período de teste termina amanhã." às 9h ou no primeiro desbloqueio. */
  readonly warningDayKey: string;
  /** Dia do fim: a notificação de fim sai no instante do fim (ou até ~10 min depois). */
  readonly endDayKey: string;
};

export function getTrialNoticeDays(trial: Trial): TrialNoticeDays {
  return {
    warningDayKey: toDayKey(addCalendarDays(startOfDay(trial.endsAt), -1)),
    endDayKey: toDayKey(trial.endsAt),
  };
}

/**
 * Preventivas permitidas no dia (spec 05, 5.1 e 5.2; doc 01, 6.6): nenhuma no
 * gratuito; no teste, no máximo 3 na véspera e no dia do fim; 4 nos demais.
 * No Premium não há notificações do teste: 4 sempre.
 */
export function getMaxPreventivePerDay(input: {
  readonly state: PlanState;
  readonly trial: Trial | null;
  readonly dayKey: string;
}): number {
  if (input.state === 'free') return 0;
  if (input.state === 'trial' && input.trial !== null) {
    const { warningDayKey, endDayKey } = getTrialNoticeDays(input.trial);
    if (input.dayKey === warningDayKey || input.dayKey === endDayKey) {
      return MAX_PREVENTIVE_ON_TRIAL_NOTICE_DAY;
    }
  }
  return MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY;
}

/** O que o plano permite (spec 05, 5.1; doc 01, 8.2). */
export type PlanAccess = {
  /** Compulsões que podem ficar ativas. */
  readonly compulsionTypes: readonly CompulsionType[];
  /** Quantas compulsões ativas, no máximo; null = todas. */
  readonly maxActiveCompulsions: number | null;
  /** Serviço de monitoramento, alertas e tela de interrupção. */
  readonly monitoring: boolean;
  /** Preventivas por gatilho (check-in, recomeço e marco valem nos dois). */
  readonly preventiveNotifications: boolean;
  /** Marcos abertos (texto e vídeo) e com notificação até este dia; null = todos. */
  readonly milestoneMaxDay: number | null;
  /** Check-ins, recaídas, emergência e vitórias dos últimos N dias; null = tudo. */
  readonly statsWindowDays: number | null;
  /** O cartão dos apps de risco nas Estatísticas (depende do monitoramento). */
  readonly riskAppsStats: boolean;
};

const FULL_ACCESS: PlanAccess = {
  compulsionTypes: ['pornography', 'short_videos'],
  maxActiveCompulsions: null,
  monitoring: true,
  preventiveNotifications: true,
  milestoneMaxDay: null,
  statsWindowDays: null,
  riskAppsStats: true,
};

/**
 * Gratuito: uma compulsão, só conteúdo adulto; sem monitoramento nem
 * preventivas; marcos até 7 dias; estatísticas recentes. Streak, check-in,
 * recaídas, emergência e celebração valem nos dois planos.
 */
const FREE_ACCESS: PlanAccess = {
  compulsionTypes: ['pornography'],
  maxActiveCompulsions: 1,
  monitoring: false,
  preventiveNotifications: false,
  milestoneMaxDay: FREE_MILESTONE_MAX_DAY,
  statsWindowDays: FREE_STATS_WINDOW_DAYS,
  riskAppsStats: false,
};

export function getPlanAccess(state: PlanState): PlanAccess {
  return state === 'free' ? FREE_ACCESS : FULL_ACCESS;
}

/** A compulsão pode ficar ativa neste plano? (vídeos curtos ficam pausados no gratuito, 5.3) */
export function canBeActive(type: CompulsionType, access: PlanAccess): boolean {
  return access.compulsionTypes.includes(type);
}

/**
 * O marco fica com cadeado neste plano? Vale mesmo para marco alcançado: a
 * celebração continua, e "Ver o marco" mostra o cadeado (spec 05, 5.1).
 */
export function isMilestoneLocked(day: number, access: PlanAccess): boolean {
  return access.milestoneMaxDay !== null && day > access.milestoneMaxDay;
}

/**
 * Primeiro dia (AAAA-MM-DD) da janela das estatísticas do plano, com hoje;
 * null = todo o histórico. Sequência atual e maior ficam fora da janela.
 */
export function getStatsWindowStart(access: PlanAccess, now: Date): string | null {
  if (access.statsWindowDays === null) return null;
  return toDayKey(addCalendarDays(startOfDay(now), -(access.statsWindowDays - 1)));
}

/**
 * O plano que vai na configuração do nativo (spec 05, 4.3). O nativo decide
 * sozinho, com o app fechado, o que o plano permite a cada instante: no fim do
 * teste sem Premium ele para o serviço, corta as preventivas e limita os marcos
 * sem esperar o JS.
 */
export type NativePlan = {
  /** Último estado conhecido do Premium. Assinatura paga nunca termina no nativo. */
  readonly premium: boolean;
  /** Fim do teste (ms desde a época Unix); null sem teste. */
  readonly trialEndsAt: number | null;
  /** Corte dos marcos no gratuito. */
  readonly freeMilestoneMaxDay: number;
};

/** O que o nativo aplica neste instante (as mesmas regras do PlanRules.kt). */
export type NativePlanAccess = {
  /** Serviço de monitoramento (e a vigilância dele, com "Proteção pausada"). */
  readonly monitoring: boolean;
  /** Preventivas permitidas no dia de `now`. */
  readonly maxPreventivePerDay: number;
  /** Marcos com notificação até este dia; null = todos. */
  readonly milestoneMaxDay: number | null;
};

/**
 * As regras do plano no nativo, para os vetores compartilhados
 * (vectors/plan-native.json), no Jest e no JUnit. Sem o plano na configuração
 * (gravada antes da Fase 6), tudo liberado, como antes.
 */
export function getNativePlanAccess(plan: NativePlan | null, now: Date): NativePlanAccess {
  if (plan === null) {
    return {
      monitoring: true,
      maxPreventivePerDay: MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY,
      milestoneMaxDay: null,
    };
  }
  const trial =
    plan.trialEndsAt === null ? null : createTrial(new Date(plan.trialEndsAt - TRIAL_DURATION_MS));
  const state = getPlanState({ trial, premiumActive: plan.premium, now });
  const free = state === 'free';
  return {
    monitoring: !free,
    maxPreventivePerDay: getMaxPreventivePerDay({ state, trial, dayKey: toDayKey(now) }),
    milestoneMaxDay: free ? plan.freeMilestoneMaxDay : null,
  };
}

// ---------------------------------------------------------------------------
// Fim do teste e da assinatura (spec 05, 5.3 e 5.4)

/** O fim do plano, no gratuito (5.3). */
export type PlanEnd = {
  /** Quando terminou: compara com a última vez em que a transição foi vista. */
  readonly endedAt: Date;
  /** Primeiro dia pausado dos vídeos curtos. */
  readonly pauseStartDayKey: string;
};

const latest = (dates: readonly Date[]): Date | null =>
  dates.length === 0 ? null : new Date(Math.max(...dates.map((date) => date.getTime())));

/**
 * O fim do plano, no gratuito; null fora dele ou sem fim conhecido.
 *
 * - **Com data:** o fim mais recente entre o do teste e o vencimento informado
 *   pelo serviço de assinatura. A pausa começa no dia seguinte.
 * - **Assinatura paga sem data** (o serviço não informou o vencimento, ou
 *   informou um anterior à última vez em que o app viu o Premium): a pausa
 *   começa no dia seguinte ao último dia visto como Premium ou no dia em que o
 *   app percebeu o fim (hoje), o que vier depois. Os dias que já contaram
 *   nunca congelam de uma vez (decisão do responsável, 07/12/2026).
 *
 * Nos dois casos, a pausa nunca começa antes do dia seguinte ao último dia
 * visto como Premium.
 */
export function getPlanEnd(input: {
  readonly trial: Trial | null;
  /** Último estado conhecido do Premium, com o vencimento (mesmo já passado). */
  readonly premium: { readonly active: boolean; readonly expiresAt: Date | null };
  /** Última vez em que o app viu o plano como Premium; null se nunca viu. */
  readonly premiumLastSeenAt: Date | null;
  readonly now: Date;
}): PlanEnd | null {
  const { trial, premium, now } = input;
  if (getPlanState({ trial, premiumActive: premium.active, now }) !== 'free') return null;
  const past = (date: Date | null): date is Date =>
    date !== null && date.getTime() <= now.getTime();
  const lastSeen = past(input.premiumLastSeenAt) ? input.premiumLastSeenAt : null;
  const expiresAt = past(premium.expiresAt) ? premium.expiresAt : null;
  const trialEnd = past(trial?.endsAt ?? null) ? (trial?.endsAt ?? null) : null;

  const paidWithoutDate =
    lastSeen !== null && (expiresAt === null || expiresAt.getTime() < lastSeen.getTime());
  if (paidWithoutDate) {
    const afterLastSeen = getPauseStartDayKey(lastSeen);
    const today = toDayKey(now);
    return {
      endedAt: latest([lastSeen, ...(trialEnd ? [trialEnd] : [])]) ?? lastSeen,
      pauseStartDayKey: afterLastSeen > today ? afterLastSeen : today,
    };
  }
  const endedAt = latest([trialEnd, expiresAt].filter(past));
  return endedAt === null ? null : { endedAt, pauseStartDayKey: getPauseStartDayKey(endedAt) };
}

/**
 * A tela de transição aparece (5.3)? Uma vez a cada fim: no gratuito, se ainda
 * não foi vista depois do último fim (`settings.plan_transition_seen_at`).
 */
export function needsPlanTransition(input: {
  readonly endedAt: Date | null;
  readonly seenAt: Date | null;
}): boolean {
  if (input.endedAt === null) return false;
  return input.seenAt === null || input.seenAt.getTime() < input.endedAt.getTime();
}

/** O que a pausa precisa saber de cada compulsão. */
export type PausableCompulsion = {
  readonly id: number;
  readonly type: CompulsionType;
  readonly status: 'active' | 'paused';
};

export type PauseChanges = {
  /** Pausar a partir deste dia (o seguinte ao fim). */
  readonly pause: readonly { readonly id: number; readonly startDayKey: string }[];
  /** Retomar: o dia de hoje já volta a contar. */
  readonly resume: readonly { readonly id: number; readonly endDayKey: string }[];
};

/**
 * Pausas que o plano pede agora (5.3 e 5.4): no gratuito, as compulsões que
 * não cabem nele (vídeos curtos) ficam pausadas a partir do dia seguinte ao
 * fim; no teste e no Premium, as pausadas voltam, e o dia de hoje já conta.
 */
export function getPauseChanges(input: {
  readonly compulsions: readonly PausableCompulsion[];
  readonly state: PlanState;
  readonly end: PlanEnd | null;
  readonly now: Date;
}): PauseChanges {
  const access = getPlanAccess(input.state);
  if (input.state === 'free') {
    if (input.end === null) return { pause: [], resume: [] };
    const startDayKey = input.end.pauseStartDayKey;
    return {
      pause: input.compulsions
        .filter((item) => item.status === 'active' && !canBeActive(item.type, access))
        .map((item) => ({ id: item.id, startDayKey })),
      resume: [],
    };
  }
  const endDayKey = toDayKey(input.now);
  return {
    pause: [],
    resume: input.compulsions
      .filter((item) => item.status === 'paused')
      .map((item) => ({ id: item.id, endDayKey })),
  };
}
