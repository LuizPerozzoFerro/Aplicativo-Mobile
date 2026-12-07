// Pausa de uma compulsão (spec 05, 5.3): no gratuito, vídeos curtos ficam
// pausados, e a streak fica **congelada** (não cresce nem quebra) até o
// usuário assinar. A tabela `compulsion_pauses` guarda os períodos; o estado
// atual continua em `user_compulsions.status` (`paused`).
//
// Um período vai do primeiro dia pausado (o dia seguinte ao fim do teste ou
// da assinatura: o dia do fim conta normalmente) até o dia em que volta a
// contar (exclusivo: ao assinar, o próprio dia já conta). Dias pausados não
// contam na streak, nos marcos nem nas estatísticas, e um evento num dia
// pausado (dia reprovado) não quebra nada.

import { addCalendarDays, fromDayKey as fromDayKeyOrNull, startOfDay, toDayKey } from './day';

export type PausePeriod = {
  /** Primeiro dia pausado (AAAA-MM-DD). */
  readonly startDayKey: string;
  /** Dia em que volta a contar (exclusivo); null na pausa em andamento. */
  readonly endDayKey: string | null;
};

/** O dia (AAAA-MM-DD) está dentro de alguma pausa? Chaves AAAA-MM-DD comparam como datas. */
export function isPausedDay(dayKey: string, pauses: readonly PausePeriod[]): boolean {
  return pauses.some(
    (pause) =>
      dayKey >= pause.startDayKey && (pause.endDayKey === null || dayKey < pause.endDayKey),
  );
}

/**
 * Dias pausados de `fromDayKey` (inclusivo) até `untilDayKey` (exclusivo),
 * o mesmo intervalo dos dias terminados de uma streak: da base até ontem. Hoje
 * nunca entra: ainda não terminou, então não conta de um jeito nem de outro.
 * Períodos sobrepostos contam uma vez só.
 */
export function countPausedDays(
  fromDayKey: string,
  untilDayKey: string,
  pauses: readonly PausePeriod[],
): number {
  if (pauses.length === 0) return 0;
  const from = fromDayKeyOrNull(fromDayKey);
  if (from === null || untilDayKey <= fromDayKey) return 0;
  let count = 0;
  for (let day = from; ; day = addCalendarDays(day, 1)) {
    const key = toDayKey(day);
    if (key >= untilDayKey) break;
    if (isPausedDay(key, pauses)) count += 1;
  }
  return count;
}

/**
 * O dia em que `days` dias contados (fora das pausas) se completam a partir
 * de `base` (o primeiro dia em que a streak mostra `days`): sem pausa, base +
 * days. Usado no dia em que um marco é alcançado. Null se uma pausa em
 * andamento chegar antes de completar: o marco não chega enquanto ela durar.
 */
export function addCountedDays(
  base: Date,
  days: number,
  pauses: readonly PausePeriod[],
): Date | null {
  if (pauses.length === 0 || days <= 0) return addCalendarDays(base, Math.max(0, days));
  const open = pauses
    .filter((pause) => pause.endDayKey === null)
    .map((pause) => pause.startDayKey)
    .sort()[0];
  let day = startOfDay(base);
  for (let counted = 0; counted < days; day = addCalendarDays(day, 1)) {
    const key = toDayKey(day);
    if (open !== undefined && key >= open) return null;
    if (!isPausedDay(key, pauses)) counted += 1;
  }
  return day;
}

/** Primeiro dia pausado a partir do fim (do teste ou da assinatura): o dia seguinte. */
export function getPauseStartDayKey(endedAt: Date): string {
  return toDayKey(addCalendarDays(startOfDay(endedAt), 1));
}
