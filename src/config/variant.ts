import Constants from 'expo-constants';

// Ponto único de leitura da variante de build (spec 01, seção 4.3). Quem
// precisar saber o ambiente ou uma flag consulta este módulo, nunca o
// app.config.ts nem process.env.

export const ENVIRONMENTS = ['development', 'preview', 'production'] as const;

export type Environment = (typeof ENVIRONMENTS)[number];

export type Features = {
  /** Detecção de domínios pela VPN local. Sempre desligada na primeira versão (D6). */
  readonly domainMonitoring: false;
};

export type Variant = {
  readonly environment: Environment;
  readonly features: Features;
  /**
   * Endereço base do conteúdo remoto (spec 04, 4.1), sem a barra final. Nulo:
   * o app usa só o catálogo embutido e o que já tiver guardado.
   */
  readonly contentBaseUrl: string | null;
  /**
   * Chave pública do SDK do RevenueCat (spec 05, 5.12): a do Test Store no
   * development, a do Google Play na produção. Nula: o serviço falso (development
   * sem chave e prévia) ou nenhum serviço (produção sem chave).
   */
  readonly revenueCatApiKey: string | null;
  /**
   * Termos de uso e política de privacidade (spec 05, 5.5), em https. Endereços
   * definitivos na Fase 7; até lá, configuráveis. Nulo: a tela de assinatura
   * mostra que estão em preparação.
   */
  readonly termsUrl: string | null;
  readonly privacyPolicyUrl: string | null;
};

export function isEnvironment(value: unknown): value is Environment {
  return typeof value === 'string' && (ENVIRONMENTS as readonly string[]).includes(value);
}

/** Servidor falso no computador, pelo `adb reverse`: só no desenvolvimento. */
const LOCAL_URL_PATTERN = /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/\S*)?$/;
const HTTPS_URL_PATTERN = /^https:\/\/[^\s/?#]+(?:\/\S*)?$/;

/** Endereço de teste do R2: tem limite de acessos e não serve para produção. */
const R2_DEV_HOST_PATTERN = /^https:\/\/(?:[^\s/?#@]+\.)?r2\.dev(?::\d+)?(?:[/?#]|$)/i;

/**
 * Endereço do conteúdo: https em qualquer ambiente; http só para o servidor
 * falso local, no desenvolvimento; nunca o r2.dev na produção (o build já
 * recusa, no app.config.ts; aqui é a segunda barreira). Lança erro com um
 * endereço inválido, para o problema aparecer no primeiro teste do build, e
 * não em silêncio.
 */
export function resolveContentBaseUrl(value: unknown, environment: Environment): string | null {
  if (value === undefined || value === null || value === '') return null;
  const valid =
    typeof value === 'string' &&
    (HTTPS_URL_PATTERN.test(value) ||
      (environment === 'development' && LOCAL_URL_PATTERN.test(value))) &&
    !(environment === 'production' && R2_DEV_HOST_PATTERN.test(value));
  if (!valid) throw new Error('Endereço do conteúdo inválido em expoConfig.extra.contentBaseUrl');
  return value.replace(/\/+$/, '');
}

/**
 * Chave do RevenueCat da variante. Na produção, só a do Google Play ("goog_"):
 * o build já recusa outra, no app.config.ts; aqui é a segunda barreira, para a
 * chave do Test Store nunca chegar à loja. Na prévia, nenhuma.
 */
export function resolveRevenueCatApiKey(value: unknown, environment: Environment): string | null {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || /\s/.test(value)) {
    throw new Error('Chave do RevenueCat inválida em expoConfig.extra.revenueCatApiKey');
  }
  if (environment === 'preview') {
    throw new Error('A prévia não usa chave do RevenueCat: ela usa o serviço falso');
  }
  if (environment === 'production' && !value.startsWith('goog_')) {
    throw new Error('A produção só aceita a chave do RevenueCat para o Google Play');
  }
  return value;
}

/** Endereço de um documento legal: só https. Lança erro com um endereço inválido. */
export function resolveLegalUrl(value: unknown, field: string): string | null {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || !HTTPS_URL_PATTERN.test(value)) {
    throw new Error(`Endereço inválido em expoConfig.extra.${field}: use https`);
  }
  return value;
}

export function resolveVariant(extra: Record<string, unknown> | undefined): Variant {
  const environment = extra?.environment;
  if (!isEnvironment(environment)) {
    throw new Error('Variante de build ausente ou inválida em expoConfig.extra.environment');
  }
  return {
    environment,
    features: { domainMonitoring: false },
    contentBaseUrl: resolveContentBaseUrl(extra?.contentBaseUrl, environment),
    revenueCatApiKey: resolveRevenueCatApiKey(extra?.revenueCatApiKey, environment),
    termsUrl: resolveLegalUrl(extra?.termsUrl, 'termsUrl'),
    privacyPolicyUrl: resolveLegalUrl(extra?.privacyPolicyUrl, 'privacyPolicyUrl'),
  };
}

export const variant: Variant = resolveVariant(Constants.expoConfig?.extra);
