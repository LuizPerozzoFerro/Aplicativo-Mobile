import { waitAtMost } from './waitAtMost';

// Espera com limite da conferência dos marcos (correção do PR #48).
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it('termina antes do limite: "done"', async () => {
  const result = waitAtMost(Promise.resolve(), 5000);
  await expect(result).resolves.toBe('done');
});

it('falha antes do limite: "done", sem rejeitar', async () => {
  const result = waitAtMost(Promise.reject(new Error('falhou')), 5000);
  await expect(result).resolves.toBe('done');
});

it('não termina nunca: "timeout" quando o limite passa', async () => {
  const result = waitAtMost(new Promise(() => undefined), 5000);
  jest.advanceTimersByTime(4999);
  let settled = false;
  void result.then(() => {
    settled = true;
  });
  await Promise.resolve();
  expect(settled).toBe(false);
  jest.advanceTimersByTime(1);
  await expect(result).resolves.toBe('timeout');
});
