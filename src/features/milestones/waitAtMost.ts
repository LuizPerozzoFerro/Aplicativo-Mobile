/**
 * Espera a promessa terminar, mas no máximo `ms` milissegundos. Resolve com
 * `done` se ela terminou (bem ou com erro) ou `timeout` se o tempo acabou antes.
 * Nunca rejeita: quem espera segue em frente nos dois casos.
 */
export function waitAtMost(promise: Promise<unknown>, ms: number): Promise<'done' | 'timeout'> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve('timeout'), ms);
    promise.then(
      () => {
        clearTimeout(timer);
        resolve('done');
      },
      () => {
        clearTimeout(timer);
        resolve('done');
      },
    );
  });
}
