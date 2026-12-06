import type { ConfigContext } from 'expo/config';

import buildConfig, {
  resolveContentConfig,
  resolveLegalUrls,
  resolveRevenueCatKey,
} from '../../app.config';

// A verificação do build (spec 04, 4.1 e P15): o app.config.ts é avaliado no
// prebuild, no Metro e no EAS; um erro aqui impede o build.

const R2_DEV = 'https://pub-0123456789abcdef.r2.dev';

describe('resolveContentConfig', () => {
  it('desenvolvimento e prévia usam o endereço de teste do R2', () => {
    for (const environment of ['development', 'preview'] as const) {
      expect(resolveContentConfig(environment, undefined)).toMatch(/^https:\/\/pub-\w+\.r2\.dev$/);
    }
  });

  it('a produção fica sem endereço até o domínio próprio', () => {
    expect(resolveContentConfig('production', undefined)).toBeNull();
  });

  it('CONTENT_BASE_URL substitui o padrão (servidor falso)', () => {
    expect(resolveContentConfig('development', 'http://localhost:8090')).toBe(
      'http://localhost:8090',
    );
    expect(resolveContentConfig('production', 'https://conteudo.example.com')).toBe(
      'https://conteudo.example.com',
    );
  });

  it.each([R2_DEV, `${R2_DEV}/`, 'https://R2.DEV/', 'https://x.r2.dev:443/pasta'])(
    'a produção apontando para o r2.dev (%s) derruba o build',
    (value) => {
      expect(() => resolveContentConfig('production', value)).toThrow(
        'A produção não pode usar o endereço de teste do R2',
      );
    },
  );

  it('na produção, endereço que não se lê como URL também derruba o build', () => {
    expect(() => resolveContentConfig('production', 'pub-x.r2.dev')).toThrow(
      'Endereço do conteúdo inválido',
    );
  });

  it('domínio que só contém "r2.dev" no meio passa', () => {
    expect(resolveContentConfig('production', 'https://r2.dev.example.com')).toBe(
      'https://r2.dev.example.com',
    );
  });
});

describe('app.config.ts', () => {
  const saved = {
    APP_ENV: process.env.APP_ENV,
    CONTENT_BASE_URL: process.env.CONTENT_BASE_URL,
    REVENUECAT_TEST_STORE_API_KEY: process.env.REVENUECAT_TEST_STORE_API_KEY,
    REVENUECAT_GOOGLE_API_KEY: process.env.REVENUECAT_GOOGLE_API_KEY,
    EAS_BUILD: process.env.EAS_BUILD,
    TERMS_URL: process.env.TERMS_URL,
    PRIVACY_POLICY_URL: process.env.PRIVACY_POLICY_URL,
  };
  afterEach(() => {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  const context = { config: {} } as ConfigContext;

  it('build de produção com CONTENT_BASE_URL no r2.dev é recusado', () => {
    process.env.APP_ENV = 'production';
    process.env.CONTENT_BASE_URL = R2_DEV;
    expect(() => buildConfig(context)).toThrow('A produção não pode usar o endereço de teste');
  });

  it('sem endereço, a chave fica indefinida, nunca null (o Expo serializaria como {})', () => {
    process.env.APP_ENV = 'production';
    delete process.env.CONTENT_BASE_URL;
    expect(buildConfig(context).extra?.contentBaseUrl).toBeUndefined();
  });

  it('build de prévia leva o r2.dev no extra', () => {
    process.env.APP_ENV = 'preview';
    delete process.env.CONTENT_BASE_URL;
    expect(buildConfig(context).extra?.contentBaseUrl).toMatch(/\.r2\.dev$/);
  });

  it('build de produção com a chave do Test Store é recusado', () => {
    process.env.APP_ENV = 'production';
    delete process.env.CONTENT_BASE_URL;
    process.env.REVENUECAT_GOOGLE_API_KEY = 'test_AbC123';
    expect(() => buildConfig(context)).toThrow('A produção só aceita a chave pública');
  });

  it('a prévia sai sem chave mesmo com as variáveis definidas', () => {
    process.env.APP_ENV = 'preview';
    delete process.env.CONTENT_BASE_URL;
    process.env.REVENUECAT_TEST_STORE_API_KEY = 'test_AbC123';
    process.env.REVENUECAT_GOOGLE_API_KEY = 'goog_AbC123';
    expect(buildConfig(context).extra?.revenueCatApiKey).toBeUndefined();
  });

  it('o development leva a chave do Test Store no extra', () => {
    process.env.APP_ENV = 'development';
    delete process.env.CONTENT_BASE_URL;
    process.env.REVENUECAT_TEST_STORE_API_KEY = 'test_AbC123';
    expect(buildConfig(context).extra?.revenueCatApiKey).toBe('test_AbC123');
  });

  it('leva os endereços dos termos e da privacidade, quando definidos', () => {
    process.env.APP_ENV = 'production';
    delete process.env.CONTENT_BASE_URL;
    process.env.TERMS_URL = 'https://exemplo.com.br/termos';
    delete process.env.PRIVACY_POLICY_URL;
    const extra = buildConfig(context).extra;
    expect(extra?.termsUrl).toBe('https://exemplo.com.br/termos');
    expect(extra && 'privacyPolicyUrl' in extra ? extra.privacyPolicyUrl : 'ausente').toBe(
      undefined,
    );
  });
});

describe('resolveLegalUrls (spec 05, 5.5)', () => {
  it('lê TERMS_URL e PRIVACY_POLICY_URL, sem espaços', () => {
    expect(
      resolveLegalUrls({
        TERMS_URL: ' https://exemplo.com.br/termos ',
        PRIVACY_POLICY_URL: 'https://exemplo.com.br/privacidade',
      }),
    ).toEqual({
      termsUrl: 'https://exemplo.com.br/termos',
      privacyPolicyUrl: 'https://exemplo.com.br/privacidade',
    });
  });

  it('vazios ou ausentes: ficam de fora', () => {
    expect(resolveLegalUrls({ TERMS_URL: '  ' })).toEqual({
      termsUrl: undefined,
      privacyPolicyUrl: undefined,
    });
  });
});

describe('permissões bloqueadas (spec 04, 5.6: o vídeo não traz permissão nova)', () => {
  const saved = process.env.APP_ENV;
  afterEach(() => {
    if (saved === undefined) delete process.env.APP_ENV;
    else process.env.APP_ENV = saved;
  });
  const blocked = (environment: string) => {
    process.env.APP_ENV = environment;
    return buildConfig({ config: {} } as ConfigContext).android?.blockedPermissions ?? [];
  };

  it('a de manter o processo acordado, do ExoPlayer, fica fora em todas as variantes', () => {
    for (const environment of ['development', 'preview', 'production']) {
      expect(blocked(environment)).toContain('android.permission.WAKE_LOCK');
    }
  });

  it('a do tipo de conexão, também do ExoPlayer, fica em todas as variantes (decisão de 23/11)', () => {
    for (const environment of ['development', 'preview', 'production']) {
      expect(blocked(environment)).not.toContain('android.permission.ACCESS_NETWORK_STATE');
    }
  });
});

describe('resolveRevenueCatKey (spec 05, 5.12)', () => {
  const TEST_STORE = 'test_AbC123';
  const GOOGLE = 'goog_AbC123';
  const both = { REVENUECAT_TEST_STORE_API_KEY: TEST_STORE, REVENUECAT_GOOGLE_API_KEY: GOOGLE };

  it('development: a do Test Store; sem ela, nenhuma (serviço falso)', () => {
    expect(resolveRevenueCatKey('development', both)).toBe(TEST_STORE);
    expect(resolveRevenueCatKey('development', { REVENUECAT_GOOGLE_API_KEY: GOOGLE })).toBeNull();
    expect(resolveRevenueCatKey('development', { REVENUECAT_TEST_STORE_API_KEY: '  ' })).toBeNull();
  });

  it('prévia: nenhuma, nunca a do Test Store (o SDK fecharia o build de release)', () => {
    expect(resolveRevenueCatKey('preview', both)).toBeNull();
  });

  it('produção: só a do Google Play', () => {
    expect(resolveRevenueCatKey('production', both)).toBe(GOOGLE);
    expect(() =>
      resolveRevenueCatKey('production', { REVENUECAT_GOOGLE_API_KEY: TEST_STORE }),
    ).toThrow('nunca a do Test Store');
  });

  it('produção sem chave: aceita no computador (check:manifest), recusa no EAS', () => {
    expect(resolveRevenueCatKey('production', {})).toBeNull();
    expect(() => resolveRevenueCatKey('production', { EAS_BUILD: 'true' })).toThrow(
      'Build de loja sem a chave do RevenueCat',
    );
  });
});
