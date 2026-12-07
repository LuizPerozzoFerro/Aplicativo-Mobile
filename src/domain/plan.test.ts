import { MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY } from './monitoring';
import {
  canBeActive,
  createTrial,
  FREE_MILESTONE_MAX_DAY,
  getMaxPreventivePerDay,
  getPauseChanges,
  getPlanEnd,
  getPlanAccess,
  getPlanState,
  getStatsWindowStart,
  getTrialDaysLeft,
  getTrialNoticeDays,
  isMilestoneLocked,
  isTrialActive,
  needsPlanTransition,
  needsTrialOnOpen,
  shortenTrial,
  TRIAL_DURATION_MS,
  type PlanState,
} from './plan';

// Fuso de São Paulo (jest.global-setup.js). Onboarding concluído em 05/12/2026, 15:32.
const STARTED = new Date(2026, 11, 5, 15, 32);
const TRIAL = createTrial(STARTED);

describe('teste de 7 dias: datas', () => {
  it('termina exatamente 7 × 24 horas depois de concluir o onboarding', () => {
    expect(TRIAL_DURATION_MS).toBe(604_800_000);
    expect(TRIAL.startedAt).toEqual(STARTED);
    expect(TRIAL.endsAt).toEqual(new Date(2026, 11, 12, 15, 32));
  });

  it('ferramenta de teste: termina daqui a N minutos, com a duração normal', () => {
    const now = new Date(2026, 11, 6, 10, 0);
    const trial = shortenTrial(now, 2);
    expect(trial.endsAt).toEqual(new Date(2026, 11, 6, 10, 2));
    expect(trial.endsAt.getTime() - trial.startedAt.getTime()).toBe(TRIAL_DURATION_MS);
    expect(isTrialActive(trial, now)).toBe(true);
  });

  it('vale até o instante do fim, que já não conta', () => {
    expect(isTrialActive(TRIAL, new Date(2026, 11, 12, 15, 31, 59, 999))).toBe(true);
    expect(isTrialActive(TRIAL, new Date(2026, 11, 12, 15, 32))).toBe(false);
    expect(isTrialActive(null, STARTED)).toBe(false);
  });

  it('quem concluiu o onboarding sem teste ganha um na abertura; durante o onboarding, não', () => {
    expect(needsTrialOnOpen({ onboardingCompleted: true, trialStartedAt: null })).toBe(true);
    expect(needsTrialOnOpen({ onboardingCompleted: true, trialStartedAt: STARTED })).toBe(false);
    expect(needsTrialOnOpen({ onboardingCompleted: false, trialStartedAt: null })).toBe(false);
  });

  it('dias restantes por dia do calendário: 7 no dia do onboarding, 0 no último dia', () => {
    expect(getTrialDaysLeft(TRIAL, STARTED)).toBe(7);
    expect(getTrialDaysLeft(TRIAL, new Date(2026, 11, 5, 23, 59))).toBe(7);
    expect(getTrialDaysLeft(TRIAL, new Date(2026, 11, 6, 0, 0))).toBe(6);
    expect(getTrialDaysLeft(TRIAL, new Date(2026, 11, 11, 22, 0))).toBe(1);
    expect(getTrialDaysLeft(TRIAL, new Date(2026, 11, 12, 8, 0))).toBe(0);
  });

  it('sem dias restantes depois do fim e sem teste', () => {
    expect(getTrialDaysLeft(TRIAL, new Date(2026, 11, 12, 15, 32))).toBeNull();
    expect(getTrialDaysLeft(null, STARTED)).toBeNull();
  });

  it('aviso na véspera do fim e notificação de fim no próprio dia', () => {
    expect(getTrialNoticeDays(TRIAL)).toEqual({
      warningDayKey: '2026-12-11',
      endDayKey: '2026-12-12',
    });
  });

  it('o aviso fica na véspera mesmo com o fim logo depois da meia-noite', () => {
    const trial = createTrial(new Date(2026, 11, 5, 0, 10));
    expect(getTrialNoticeDays(trial)).toEqual({
      warningDayKey: '2026-12-11',
      endDayKey: '2026-12-12',
    });
  });

  it('o aviso troca de mês e de ano', () => {
    expect(getTrialNoticeDays(createTrial(new Date(2026, 11, 25, 10, 0)))).toEqual({
      warningDayKey: '2026-12-31',
      endDayKey: '2027-01-01',
    });
  });
});

describe('estado do plano', () => {
  const state = (premiumActive: boolean, now: Date, trial = TRIAL as typeof TRIAL | null) =>
    getPlanState({ trial, premiumActive, now });

  it('teste até o fim; depois, gratuito', () => {
    expect(state(false, STARTED)).toBe('trial');
    expect(state(false, new Date(2026, 11, 12, 15, 31))).toBe('trial');
    expect(state(false, new Date(2026, 11, 12, 15, 32))).toBe('free');
  });

  it('a assinatura ganha do teste e vale depois dele', () => {
    expect(state(true, STARTED)).toBe('premium');
    expect(state(true, new Date(2027, 5, 1))).toBe('premium');
    expect(state(true, STARTED, null)).toBe('premium');
  });

  it('sem teste e sem assinatura: gratuito', () => {
    expect(state(false, STARTED, null)).toBe('free');
  });
});

describe('o que cada plano permite (spec 05, 5.1)', () => {
  const free = getPlanAccess('free');
  const paid: PlanState[] = ['trial', 'premium'];

  it('compulsões ativas: no gratuito, 1, só conteúdo adulto; no teste e no Premium, todas', () => {
    expect(free.maxActiveCompulsions).toBe(1);
    expect(canBeActive('pornography', free)).toBe(true);
    expect(canBeActive('short_videos', free)).toBe(false);
    for (const state of paid) {
      const access = getPlanAccess(state);
      expect(access.maxActiveCompulsions).toBeNull();
      expect(canBeActive('pornography', access)).toBe(true);
      expect(canBeActive('short_videos', access)).toBe(true);
    }
  });

  it('monitoramento, alertas e tela de interrupção: só no teste e no Premium', () => {
    expect(free.monitoring).toBe(false);
    for (const state of paid) expect(getPlanAccess(state).monitoring).toBe(true);
  });

  it('preventivas por gatilho: só no teste e no Premium', () => {
    expect(free.preventiveNotifications).toBe(false);
    for (const state of paid) expect(getPlanAccess(state).preventiveNotifications).toBe(true);
  });

  it('marcos e vídeos: no gratuito, até 7 dias; acima, cadeado mesmo se alcançado', () => {
    expect(FREE_MILESTONE_MAX_DAY).toBe(7);
    expect(isMilestoneLocked(1, free)).toBe(false);
    expect(isMilestoneLocked(7, free)).toBe(false);
    expect(isMilestoneLocked(14, free)).toBe(true);
    expect(isMilestoneLocked(365, free)).toBe(true);
    for (const state of paid) {
      expect(isMilestoneLocked(365, getPlanAccess(state))).toBe(false);
    }
  });

  it('estatísticas: no gratuito, os últimos 7 dias (com hoje) e sem o cartão dos apps de risco', () => {
    const now = new Date(2026, 11, 20, 10, 0);
    expect(getStatsWindowStart(free, now)).toBe('2026-12-14');
    expect(free.riskAppsStats).toBe(false);
    for (const state of paid) {
      expect(getStatsWindowStart(getPlanAccess(state), now)).toBeNull();
      expect(getPlanAccess(state).riskAppsStats).toBe(true);
    }
  });

  it('a janela das estatísticas troca de mês', () => {
    expect(getStatsWindowStart(free, new Date(2026, 11, 3, 1, 0))).toBe('2026-11-27');
  });
});

describe('preventivas por dia (spec 05, 5.2; doc 01, 6.6)', () => {
  const max = (state: PlanState, dayKey: string, trial = TRIAL as typeof TRIAL | null) =>
    getMaxPreventivePerDay({ state, trial, dayKey });

  it('no teste: 3 na véspera e no dia do fim; 4 nos outros dias', () => {
    expect(max('trial', '2026-12-10')).toBe(MAX_PREVENTIVE_NOTIFICATIONS_PER_DAY);
    expect(max('trial', '2026-12-11')).toBe(3);
    expect(max('trial', '2026-12-12')).toBe(3);
  });

  it('no Premium não há notificações do teste: 4 sempre', () => {
    expect(max('premium', '2026-12-11')).toBe(4);
    expect(max('premium', '2026-12-12')).toBe(4);
    expect(max('premium', '2026-12-11', null)).toBe(4);
  });

  it('no gratuito, nenhuma', () => {
    expect(max('free', '2026-12-13')).toBe(0);
    expect(max('free', '2026-12-13', null)).toBe(0);
  });
});

describe('fim do teste e da assinatura (spec 05, 5.3 e 5.4)', () => {
  const trial = createTrial(new Date(2026, 11, 5, 18, 32));
  const after = new Date(2026, 11, 13, 10, 0);
  const inactive = { active: false, expiresAt: null };
  const end = (
    now: Date,
    premium: { active: boolean; expiresAt: Date | null } = inactive,
    premiumLastSeenAt: Date | null = null,
  ) => getPlanEnd({ trial, premium, premiumLastSeenAt, now });

  it('quando terminou: o fim do teste, no gratuito; a pausa começa no dia seguinte', () => {
    expect(end(after)).toEqual({ endedAt: trial.endsAt, pauseStartDayKey: '2026-12-13' });
    expect(end(new Date(2026, 11, 12))).toBeNull();
  });

  it('assinatura paga vencida depois do teste: o vencimento', () => {
    const expiresAt = new Date(2027, 0, 12, 18, 32);
    const lastSeen = new Date(2027, 0, 12, 9, 0);
    expect(end(new Date(2027, 0, 20), { active: false, expiresAt }, lastSeen)).toEqual({
      endedAt: expiresAt,
      pauseStartDayKey: '2027-01-13',
    });
  });

  it('assinou, usou meses e cancelou, sem data informada: nada congela de uma vez', () => {
    // Visto como Premium pela última vez em 10/04; o app percebeu o fim em 20/04.
    const lastSeen = new Date(2027, 3, 10, 8, 0);
    expect(end(new Date(2027, 3, 20, 9, 0), inactive, lastSeen)).toEqual({
      endedAt: lastSeen,
      pauseStartDayKey: '2027-04-20',
    });
    // Percebido no mesmo dia da última vez como Premium: a pausa começa amanhã.
    expect(end(new Date(2027, 3, 10, 22, 0), inactive, lastSeen)?.pauseStartDayKey).toBe(
      '2027-04-11',
    );
  });

  it('nunca antes do último dia visto como Premium, mesmo com um vencimento anterior', () => {
    const lastSeen = new Date(2027, 3, 10, 8, 0);
    const earlier = { active: false, expiresAt: new Date(2027, 2, 1) };
    expect(end(new Date(2027, 3, 20, 9, 0), earlier, lastSeen)?.pauseStartDayKey).toBe(
      '2027-04-20',
    );
  });

  it('com o Premium ativo, nada terminou', () => {
    expect(end(after, { active: true, expiresAt: null })).toBeNull();
  });

  it('transição: uma vez a cada fim', () => {
    const endedAt = trial.endsAt;
    expect(needsPlanTransition({ endedAt, seenAt: null })).toBe(true);
    expect(needsPlanTransition({ endedAt, seenAt: after })).toBe(false);
    // A assinatura que veio depois terminou: aparece de novo.
    expect(needsPlanTransition({ endedAt: new Date(2027, 0, 12, 18, 32), seenAt: after })).toBe(
      true,
    );
    expect(needsPlanTransition({ endedAt: null, seenAt: null })).toBe(false);
  });

  const compulsions = [
    { id: 1, type: 'pornography', status: 'active' },
    { id: 2, type: 'short_videos', status: 'active' },
  ] as const;

  it('no gratuito, vídeos curtos pausam a partir do dia seguinte ao fim', () => {
    expect(getPauseChanges({ compulsions, state: 'free', end: end(after), now: after })).toEqual({
      pause: [{ id: 2, startDayKey: '2026-12-13' }],
      resume: [],
    });
  });

  it('já pausada, nada muda; sem fim conhecido, nada pausa', () => {
    const paused = [compulsions[0], { ...compulsions[1], status: 'paused' as const }];
    expect(
      getPauseChanges({ compulsions: paused, state: 'free', end: end(after), now: after }),
    ).toEqual({ pause: [], resume: [] });
    expect(getPauseChanges({ compulsions, state: 'free', end: null, now: after })).toEqual({
      pause: [],
      resume: [],
    });
  });

  it('ao assinar, as pausadas voltam e hoje já conta', () => {
    const paused = [compulsions[0], { ...compulsions[1], status: 'paused' as const }];
    for (const state of ['premium', 'trial'] as const) {
      expect(getPauseChanges({ compulsions: paused, state, end: null, now: after })).toEqual({
        pause: [],
        resume: [{ id: 2, endDayKey: '2026-12-13' }],
      });
    }
  });
});
