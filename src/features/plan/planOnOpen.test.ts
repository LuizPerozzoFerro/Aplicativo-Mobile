import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';
import { createTrial } from '@/domain/plan';
import { INACTIVE_PREMIUM, type PremiumStatus } from '@/subscription';

import { applyPlanOnOpen } from './planOnOpen';
import type { PremiumSnapshot } from './premiumTracker';

// O teste começou em 01/12 às 18h e terminou em 08/12 às 18h.
const TRIAL = createTrial(new Date(2026, 11, 1, 18, 0));
const AFTER_END = new Date(2026, 11, 10, 9, 0);

const known = (premium: PremiumStatus): PremiumSnapshot => ({ premium, stale: false });
const FREE = known(INACTIVE_PREMIUM);

let repositories: Repositories;

function addBoth() {
  const videos = repositories.compulsions.add({
    type: 'short_videos',
    startedAt: new Date(2026, 10, 20),
    dailyLimitMinutes: 60,
  });
  const adult = repositories.compulsions.add({
    type: 'pornography',
    startedAt: new Date(2026, 10, 20),
  });
  return { videos: videos.id, adult: adult.id };
}

const statusOf = (id: number) =>
  repositories.compulsions.list().find((compulsion) => compulsion.id === id)?.status;

beforeEach(async () => {
  repositories = createRepositories((await createTestDatabase()).db);
  repositories.settings.setOnboardingCompleted(true);
  repositories.settings.replaceTrial(TRIAL);
});

describe('plano aplicado ao abrir (spec 05, 5.3 e 5.4)', () => {
  it('no gratuito: pausa os vídeos curtos a partir do dia seguinte ao fim, e pede a transição', () => {
    const { videos, adult } = addBoth();
    expect(applyPlanOnOpen(repositories, FREE, AFTER_END)).toEqual({ transition: true });
    expect(statusOf(videos)).toBe('paused');
    expect(statusOf(adult)).toBe('active');
    expect(repositories.compulsions.listPauses(videos)).toEqual([
      { startDayKey: '2026-12-09', endDayKey: null },
    ]);
  });

  it('a transição aparece uma vez a cada fim; a pausa não se repete', () => {
    const { videos } = addBoth();
    applyPlanOnOpen(repositories, FREE, AFTER_END);
    repositories.settings.markPlanTransitionSeen(AFTER_END);
    expect(applyPlanOnOpen(repositories, FREE, new Date(2026, 11, 11, 9, 0))).toEqual({
      transition: false,
    });
    expect(repositories.compulsions.listPauses(videos)).toHaveLength(1);
  });

  it('o serviço nunca respondeu: não pausa nem abre a transição', () => {
    const { videos } = addBoth();
    expect(applyPlanOnOpen(repositories, { premium: null, stale: true }, AFTER_END)).toEqual({
      transition: false,
    });
    expect(statusOf(videos)).toBe('active');
    expect(repositories.compulsions.listPauses(videos)).toEqual([]);
  });

  it('resposta guardada (do cache do RevenueCat ou de antes de uma consulta que falhou) conta', () => {
    const { videos } = addBoth();
    expect(
      applyPlanOnOpen(repositories, { premium: INACTIVE_PREMIUM, stale: true }, AFTER_END),
    ).toEqual({ transition: true });
    expect(statusOf(videos)).toBe('paused');
  });

  it('assinou, usou meses e cancelou sem data informada: a pausa começa quando o app percebe o fim', () => {
    const { videos } = addBoth();
    const premium = known({ active: true, expiresAt: null, willRenew: true });
    // Visto como Premium em vários dias, até 10/04/2027.
    for (const day of [
      new Date(2026, 11, 14, 9, 0),
      new Date(2027, 1, 1, 9, 0),
      new Date(2027, 3, 10, 8, 0),
    ]) {
      applyPlanOnOpen(repositories, premium, day);
    }
    expect(repositories.settings.get().premiumLastSeenAt).toEqual(new Date(2027, 3, 10, 8, 0));
    // Cancelou; o serviço não informa o vencimento. O app percebe o fim em 20/04.
    expect(applyPlanOnOpen(repositories, FREE, new Date(2027, 3, 20, 9, 0))).toEqual({
      transition: true,
    });
    expect(repositories.compulsions.listPauses(videos)).toEqual([
      { startDayKey: '2027-04-20', endDayKey: null },
    ]);
  });

  it('ao assinar: retoma, e o próprio dia já conta', () => {
    const { videos } = addBoth();
    applyPlanOnOpen(repositories, FREE, AFTER_END);
    const subscribedAt = new Date(2026, 11, 14, 20, 0);
    const premium = known({
      active: true,
      expiresAt: new Date(2027, 0, 14, 20, 0),
      willRenew: true,
    });
    expect(applyPlanOnOpen(repositories, premium, subscribedAt)).toEqual({ transition: false });
    expect(statusOf(videos)).toBe('active');
    expect(repositories.compulsions.listPauses(videos)).toEqual([
      { startDayKey: '2026-12-09', endDayKey: '2026-12-14' },
    ]);
  });

  it('fim de uma assinatura paga: a pausa começa depois do vencimento, e a transição volta', () => {
    const { videos } = addBoth();
    applyPlanOnOpen(repositories, FREE, AFTER_END);
    repositories.settings.markPlanTransitionSeen(AFTER_END);
    const paid = { active: true, expiresAt: new Date(2027, 0, 14, 20, 0), willRenew: true };
    applyPlanOnOpen(repositories, known(paid), new Date(2026, 11, 14, 20, 0));

    const ended = known({ active: false, expiresAt: paid.expiresAt, willRenew: false });
    expect(applyPlanOnOpen(repositories, ended, new Date(2027, 0, 16, 8, 0))).toEqual({
      transition: true,
    });
    expect(repositories.compulsions.listPauses(videos)).toEqual([
      { startDayKey: '2026-12-09', endDayKey: '2026-12-14' },
      { startDayKey: '2027-01-15', endDayKey: null },
    ]);
  });

  it('durante o teste, nada muda', () => {
    const { videos } = addBoth();
    expect(applyPlanOnOpen(repositories, FREE, new Date(2026, 11, 5, 9, 0))).toEqual({
      transition: false,
    });
    expect(statusOf(videos)).toBe('active');
  });

  it('com o onboarding em andamento, nunca abre a transição', () => {
    addBoth();
    repositories.settings.setOnboardingCompleted(false);
    expect(applyPlanOnOpen(repositories, FREE, AFTER_END)).toEqual({ transition: false });
  });
});
