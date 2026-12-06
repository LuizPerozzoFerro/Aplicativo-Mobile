import {
  getAnnualSavingsPercent,
  getDefaultOfferPeriod,
  type OfferPrice,
} from './subscriptionOffer';

const monthly = (price: number, currencyCode = 'BRL'): OfferPrice => ({
  period: 'monthly',
  price,
  currencyCode,
});
const annual = (price: number, currencyCode = 'BRL'): OfferPrice => ({
  period: 'annual',
  price,
  currencyCode,
});

describe('getAnnualSavingsPercent', () => {
  it('preços de lançamento: R$ 129,90 por ano contra 12 × R$ 19,90 = 45%', () => {
    // 1 - 129,90 / 238,80 = 45,6%: arredonda para baixo.
    expect(getAnnualSavingsPercent([monthly(19.9), annual(129.9)])).toBe(45);
  });

  it('arredonda para baixo, sem prometer mais do que economiza', () => {
    // 1 - 100 / 120 = 16,67%.
    expect(getAnnualSavingsPercent([monthly(10), annual(100)])).toBe(16);
  });

  it('conta em centavos (sem erro de ponto flutuante)', () => {
    // 1 - 0,36 / (12 × 0,05) = 40% exatos.
    expect(getAnnualSavingsPercent([monthly(0.05), annual(0.36)])).toBe(40);
  });

  it('a ordem dos planos não importa', () => {
    expect(getAnnualSavingsPercent([annual(129.9), monthly(19.9)])).toBe(45);
  });

  it('sem economia (anual igual ou mais caro que 12 meses): null', () => {
    expect(getAnnualSavingsPercent([monthly(10), annual(120)])).toBeNull();
    expect(getAnnualSavingsPercent([monthly(10), annual(130)])).toBeNull();
  });

  it('economia abaixo de 1%: null (não mostra "0%")', () => {
    expect(getAnnualSavingsPercent([monthly(10), annual(119.5)])).toBeNull();
  });

  it('falta um dos planos: null', () => {
    expect(getAnnualSavingsPercent([monthly(19.9)])).toBeNull();
    expect(getAnnualSavingsPercent([annual(129.9)])).toBeNull();
    expect(getAnnualSavingsPercent([])).toBeNull();
  });

  it('moedas diferentes: null', () => {
    expect(getAnnualSavingsPercent([monthly(19.9, 'BRL'), annual(129.9, 'USD')])).toBeNull();
  });

  it('preço inválido: null', () => {
    expect(getAnnualSavingsPercent([monthly(0), annual(129.9)])).toBeNull();
    expect(getAnnualSavingsPercent([monthly(19.9), annual(Number.NaN)])).toBeNull();
    expect(getAnnualSavingsPercent([monthly(-1), annual(129.9)])).toBeNull();
  });
});

describe('getDefaultOfferPeriod', () => {
  it('o anual vem pré-selecionado', () => {
    expect(getDefaultOfferPeriod([monthly(19.9), annual(129.9)])).toBe('annual');
  });

  it('sem o anual, o primeiro à venda', () => {
    expect(getDefaultOfferPeriod([monthly(19.9)])).toBe('monthly');
  });

  it('nada à venda: null', () => {
    expect(getDefaultOfferPeriod([])).toBeNull();
  });
});
