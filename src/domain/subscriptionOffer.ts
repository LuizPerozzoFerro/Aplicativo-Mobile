// Regras da oferta na tela de assinatura (spec 05, 5.5): o anual vem
// pré-selecionado e mostra a economia sobre 12 meses do mensal. Os preços vêm
// da loja; aqui só a conta da porcentagem, sem formatar dinheiro (os textos
// de preço já chegam formatados pela loja).

export type OfferPeriod = 'monthly' | 'annual';

/** O mínimo de um plano à venda para as regras da oferta. */
export type OfferPrice = {
  readonly period: OfferPeriod;
  /** Preço cobrado no período, na moeda da loja. */
  readonly price: number;
  readonly currencyCode: string;
};

/** Em centavos inteiros, para a conta não sofrer com o ponto flutuante. */
function toCents(price: number): number | null {
  if (!Number.isFinite(price) || price <= 0) return null;
  return Math.round(price * 100);
}

/**
 * Economia do anual sobre 12 meses do mensal, em porcentagem inteira,
 * arredondada para baixo (nunca promete mais do que economiza). Null quando
 * não há economia, falta um dos planos, um preço é inválido ou as moedas
 * diferem.
 */
export function getAnnualSavingsPercent(plans: readonly OfferPrice[]): number | null {
  const monthly = plans.find((plan) => plan.period === 'monthly');
  const annual = plans.find((plan) => plan.period === 'annual');
  if (!monthly || !annual || monthly.currencyCode !== annual.currencyCode) return null;
  const monthlyCents = toCents(monthly.price);
  const annualCents = toCents(annual.price);
  if (monthlyCents === null || annualCents === null) return null;
  const twelveMonths = monthlyCents * 12;
  const percent = Math.floor(((twelveMonths - annualCents) * 100) / twelveMonths);
  return percent > 0 ? percent : null;
}

/** O plano que a tela abre selecionado: o anual, se estiver à venda (spec 05, 5.5). */
export function getDefaultOfferPeriod(plans: readonly OfferPrice[]): OfferPeriod | null {
  if (plans.some((plan) => plan.period === 'annual')) return 'annual';
  return plans[0]?.period ?? null;
}
