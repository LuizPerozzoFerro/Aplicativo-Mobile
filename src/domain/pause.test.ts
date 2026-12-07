import { fromDayKey, toDayKey } from './day';
import { getExpectedReaches, getStreakSegments } from './milestones';
import {
  addCountedDays,
  countPausedDays,
  getPauseStartDayKey,
  isPausedDay,
  type PausePeriod,
} from './pause';
import { countDayResults, getStreakStats } from './statistics';
import { getCalendarStreakBase, getStreakBase, getStreakDays } from './streak';

// Cenário da spec 05, 5.3: vídeos curtos desde 01/12; o teste termina em
// 12/12 às 18:32; a pausa começa em 13/12. Ao assinar em 20/12, o próprio dia
// já conta.
const day = (key: string) => fromDayKey(key)!;
const at = (key: string, hours = 12) => new Date(day(key).getTime() + hours * 3_600_000);
const startedAt = day('2026-12-01');
const open: PausePeriod[] = [{ startDayKey: '2026-12-13', endDayKey: null }];
const closed: PausePeriod[] = [{ startDayKey: '2026-12-13', endDayKey: '2026-12-20' }];

describe('período de pausa', () => {
  it('a pausa começa no dia seguinte ao fim (o dia do fim conta)', () => {
    expect(getPauseStartDayKey(new Date(2026, 11, 12, 18, 32))).toBe('2026-12-13');
    expect(getPauseStartDayKey(new Date(2026, 11, 31, 23, 59))).toBe('2027-01-01');
  });

  it('dias pausados: do início (inclusive) ao fim (exclusivo); sem fim, para sempre', () => {
    expect(isPausedDay('2026-12-12', closed)).toBe(false);
    expect(isPausedDay('2026-12-13', closed)).toBe(true);
    expect(isPausedDay('2026-12-19', closed)).toBe(true);
    expect(isPausedDay('2026-12-20', closed)).toBe(false);
    expect(isPausedDay('2027-06-01', open)).toBe(true);
  });

  it('conta os dias pausados de um dia (inclusive) até outro (exclusivo), sem repetir os sobrepostos', () => {
    expect(countPausedDays('2026-12-01', '2026-12-15', open)).toBe(2);
    expect(countPausedDays('2026-12-01', '2026-12-13', open)).toBe(0);
    expect(countPausedDays('2026-12-13', '2026-12-14', open)).toBe(1);
    expect(countPausedDays('2026-12-01', '2026-12-31', closed)).toBe(7);
    expect(countPausedDays('2026-12-15', '2026-12-31', closed)).toBe(5);
    expect(
      countPausedDays('2026-12-01', '2026-12-31', [
        ...closed,
        { startDayKey: '2026-12-15', endDayKey: '2026-12-17' },
      ]),
    ).toBe(7);
    expect(countPausedDays('2026-12-01', '2026-12-31', [])).toBe(0);
    // Assinar no mesmo dia em que a pausa começaria: período vazio.
    expect(
      countPausedDays('2026-12-01', '2026-12-31', [
        { startDayKey: '2026-12-13', endDayKey: '2026-12-12' },
      ]),
    ).toBe(0);
  });

  it('dias contados depois da base pulam os pausados; numa pausa em andamento, nunca chegam', () => {
    expect(toDayKey(addCountedDays(startedAt, 14, [])!)).toBe('2026-12-15');
    expect(toDayKey(addCountedDays(startedAt, 11, closed)!)).toBe('2026-12-12');
    // O dia do fim (12/12) completa o 12º dia: a streak mostra 12 já no primeiro dia pausado.
    expect(toDayKey(addCountedDays(startedAt, 12, closed)!)).toBe('2026-12-13');
    expect(toDayKey(addCountedDays(startedAt, 13, closed)!)).toBe('2026-12-21');
    expect(toDayKey(addCountedDays(startedAt, 14, closed)!)).toBe('2026-12-22');
    expect(toDayKey(addCountedDays(startedAt, 11, open)!)).toBe('2026-12-12');
    expect(toDayKey(addCountedDays(startedAt, 12, open)!)).toBe('2026-12-13');
    expect(addCountedDays(startedAt, 13, open)).toBeNull();
  });
});

describe('streak congelada (spec 05, 5.3)', () => {
  const streak = (now: Date, pauses: readonly PausePeriod[], eventDayKeys: string[] = []) =>
    getStreakDays({ startedAt, eventDayKeys, now, pauses });

  it('não cresce durante a pausa, e o dia do fim já entrou', () => {
    expect(streak(at('2026-12-12'), open)).toBe(11);
    expect(streak(at('2026-12-13'), open)).toBe(12);
    expect(streak(at('2026-12-14'), open)).toBe(12);
    expect(streak(at('2027-01-30'), open)).toBe(12);
  });

  it('ao assinar, continua de onde parou, e o próprio dia já conta', () => {
    expect(streak(at('2026-12-20'), closed)).toBe(12);
    expect(streak(at('2026-12-22'), closed)).toBe(14);
  });

  it('não quebra: um dia reprovado dentro da pausa não conta', () => {
    expect(streak(at('2026-12-22'), closed, ['2026-12-14'])).toBe(14);
    expect(
      getStreakBase({ startedAt, eventDayKeys: ['2026-12-14'], now: at('2026-12-22') }),
    ).toEqual(day('2026-12-14'));
  });

  it('o dia do fim conta normalmente: reprovado nele, quebra', () => {
    expect(streak(at('2026-12-20'), closed, ['2026-12-12'])).toBe(1);
  });

  it('sem pausa, como antes', () => {
    expect(streak(at('2026-12-15'), [])).toBe(14);
    expect(getStreakDays({ startedAt, eventDayKeys: [], now: at('2026-12-15') })).toBe(14);
  });
});

describe('marcos com pausa', () => {
  it('o marco chega N dias contados depois da base', () => {
    const now = at('2026-12-31');
    const [segment] = getStreakSegments({ startedAt, eventDayKeys: [], now, pauses: closed });
    const reaches = getExpectedReaches(segment!, [1, 3, 7, 14, 30], now, closed);
    expect(reaches.map((reach) => [reach.milestoneDay, reach.reachedOn])).toEqual([
      [1, '2026-12-02'],
      [3, '2026-12-04'],
      [7, '2026-12-08'],
      [14, '2026-12-22'],
    ]);
  });

  it('pausa em andamento: nenhum marco novo', () => {
    const now = at('2027-03-01');
    const [segment] = getStreakSegments({ startedAt, eventDayKeys: [], now, pauses: open });
    const reaches = getExpectedReaches(segment!, [1, 3, 7, 14, 30], now, open);
    expect(reaches.map((reach) => reach.milestoneDay)).toEqual([1, 3, 7]);
  });

  it('dia reprovado dentro da pausa não abre sequência nova', () => {
    const segments = getStreakSegments({
      startedAt,
      eventDayKeys: ['2026-12-14'],
      now: at('2026-12-31'),
      pauses: closed,
    });
    expect(segments).toHaveLength(1);
  });
});

describe('estatísticas com pausa', () => {
  it('a sequência não conta os dias pausados', () => {
    const stats = getStreakStats({
      startedAt,
      eventDayKeys: ['2026-12-25'],
      now: at('2026-12-31'),
      pauses: closed,
    });
    // 01/12 a 25/12: 24 dias de calendário, 7 pausados. Depois, 25/12 a 31/12: 6.
    expect(stats.sequences.map((sequence) => sequence.days)).toEqual([6, 17]);
    expect(stats.current).toBe(6);
    expect(stats.longest).toBe(17);
  });

  it('dias pausados não são aprovados nem reprovados', () => {
    const results = countDayResults({
      startedAt,
      failedDayKeys: ['2026-12-05', '2026-12-14'],
      now: at('2026-12-22'),
      pauses: closed,
    });
    // Terminados: 01/12 a 21/12 = 21; pausados: 13/12 a 19/12 = 7; reprovado fora da pausa: 1.
    expect(results).toEqual({ approved: 13, failed: 1 });
  });

  it('sem pausa, como antes', () => {
    expect(
      countDayResults({ startedAt, failedDayKeys: ['2026-12-05'], now: at('2026-12-22') }),
    ).toEqual({ approved: 20, failed: 1 });
  });
});

describe('base para o nativo (só dias de calendário)', () => {
  it('andada pelos dias pausados: hoje − base dá a streak congelada', () => {
    const now = at('2026-12-22');
    const { base, shifted } = getCalendarStreakBase({
      startedAt,
      eventDayKeys: [],
      now,
      pauses: closed,
    });
    expect(toDayKey(base)).toBe('2026-12-08');
    expect(shifted).toBe(true);
    expect(getStreakDays({ startedAt, eventDayKeys: [], now, pauses: closed })).toBe(14);
  });

  it('no primeiro dia pausado, a base ainda não andou; depois, anda um dia por dia pausado', () => {
    const first = getCalendarStreakBase({
      startedAt,
      eventDayKeys: [],
      now: at('2026-12-13'),
      pauses: open,
    });
    expect(first).toEqual({ base: startedAt, shifted: false });
    const second = getCalendarStreakBase({
      startedAt,
      eventDayKeys: [],
      now: at('2026-12-14'),
      pauses: open,
    });
    expect(toDayKey(second.base)).toBe('2026-12-02');
    expect(second.shifted).toBe(true);
  });

  it('sem pausa, a base de sempre', () => {
    const { base, shifted } = getCalendarStreakBase({
      startedAt,
      eventDayKeys: [],
      now: at('2026-12-22'),
    });
    expect(base).toEqual(startedAt);
    expect(shifted).toBe(false);
  });
});
