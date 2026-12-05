import { createRepositories, type Repositories } from '@/data/repositories';
import { createTestDatabase } from '@/data/testing';

import { startTrialOnOpen } from './trialOnOpen';

const OPENED = new Date(2026, 11, 5, 18, 0);

let repositories: Repositories;

beforeEach(async () => {
  repositories = createRepositories((await createTestDatabase()).db);
});

describe('teste de 7 dias na abertura (spec 05, 4.2)', () => {
  it('quem já usava o app ganha o teste a partir da primeira abertura da Fase 6', () => {
    repositories.settings.setOnboardingCompleted(true);
    startTrialOnOpen(repositories, OPENED);
    expect(repositories.settings.getTrial()).toEqual({
      startedAt: OPENED,
      endsAt: new Date(2026, 11, 12, 18, 0),
    });
  });

  it('as aberturas seguintes não mudam o teste', () => {
    repositories.settings.setOnboardingCompleted(true);
    startTrialOnOpen(repositories, OPENED);
    startTrialOnOpen(repositories, new Date(2026, 11, 9, 8, 0));
    expect(repositories.settings.getTrial()?.startedAt).toEqual(OPENED);
  });

  it('durante o onboarding, não começa: o teste sai no "Começar"', () => {
    startTrialOnOpen(repositories, OPENED);
    expect(repositories.settings.getTrial()).toBeNull();
    repositories.settings.setOnboardingStep('summary');
    startTrialOnOpen(repositories, OPENED);
    expect(repositories.settings.getTrial()).toBeNull();
  });
});
