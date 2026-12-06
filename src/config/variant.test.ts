import {
  ENVIRONMENTS,
  isEnvironment,
  resolveContentBaseUrl,
  resolveLegalUrl,
  resolveRevenueCatApiKey,
  resolveVariant,
  variant,
} from './variant';

describe('resolveVariant', () => {
  it.each(ENVIRONMENTS)('aceita o ambiente %s', (environment) => {
    expect(resolveVariant({ environment }).environment).toBe(environment);
  });

  it('mantém a detecção de domínios desligada em todos os ambientes (D6)', () => {
    for (const environment of ENVIRONMENTS) {
      expect(resolveVariant({ environment }).features.domainMonitoring).toBe(false);
    }
  });

  it.each([undefined, {}, { environment: 'staging' }, { environment: 1 }])(
    'lança erro com a config %p',
    (extra) => {
      expect(() => resolveVariant(extra as Record<string, unknown> | undefined)).toThrow(
        'Variante de build ausente ou inválida',
      );
    },
  );
});

describe('isEnvironment', () => {
  it('reconhece só os três ambientes', () => {
    expect(isEnvironment('production')).toBe(true);
    expect(isEnvironment('Production')).toBe(false);
    expect(isEnvironment(undefined)).toBe(false);
  });
});

describe('variant', () => {
  it('lê o ambiente do expo-constants (simulado no jest.setup.ts)', () => {
    expect(variant).toEqual({
      environment: 'development',
      features: { domainMonitoring: false },
      contentBaseUrl: null,
      revenueCatApiKey: null,
      termsUrl: null,
      privacyPolicyUrl: null,
    });
  });
});

describe('resolveContentBaseUrl', () => {
  it.each([undefined, null, ''])('sem endereço (%p), fica nulo', (value) => {
    for (const environment of ENVIRONMENTS) {
      expect(resolveContentBaseUrl(value, environment)).toBeNull();
    }
  });

  it('aceita https em qualquer ambiente e tira a barra final', () => {
    for (const environment of ENVIRONMENTS) {
      expect(resolveContentBaseUrl('https://conteudo.example.com/', environment)).toBe(
        'https://conteudo.example.com',
      );
    }
  });

  it('aceita o servidor falso local (http) só no desenvolvimento', () => {
    expect(resolveContentBaseUrl('http://localhost:8090', 'development')).toBe(
      'http://localhost:8090',
    );
    expect(resolveContentBaseUrl('http://127.0.0.1:8090/', 'development')).toBe(
      'http://127.0.0.1:8090',
    );
    expect(() => resolveContentBaseUrl('http://localhost:8090', 'preview')).toThrow();
    expect(() => resolveContentBaseUrl('http://localhost:8090', 'production')).toThrow();
  });

  it.each(['http://conteudo.example.com', 'ftp://example.com', 'example.com', 'https://', 3])(
    'recusa %p',
    (value) => {
      expect(() => resolveContentBaseUrl(value, 'development')).toThrow(
        'Endereço do conteúdo inválido',
      );
    },
  );

  it('recusa o endereço de teste do R2 (r2.dev) só na produção', () => {
    const r2dev = 'https://pub-0123456789abcdef.r2.dev';
    expect(resolveContentBaseUrl(r2dev, 'development')).toBe(r2dev);
    expect(resolveContentBaseUrl(`${r2dev}/`, 'preview')).toBe(r2dev);
    for (const value of [r2dev, 'https://R2.DEV', 'https://pub-x.r2.dev:443/conteudo']) {
      expect(() => resolveContentBaseUrl(value, 'production')).toThrow(
        'Endereço do conteúdo inválido',
      );
    }
    // Domínio que só contém "r2.dev" no meio não é o endereço de teste.
    expect(resolveContentBaseUrl('https://r2.dev.example.com', 'production')).toBe(
      'https://r2.dev.example.com',
    );
    expect(resolveContentBaseUrl('https://conteudo-r2.dev-site.com', 'production')).toBe(
      'https://conteudo-r2.dev-site.com',
    );
  });

  it('resolveVariant lê o endereço do extra', () => {
    expect(
      resolveVariant({ environment: 'preview', contentBaseUrl: 'https://conteudo.example.com' })
        .contentBaseUrl,
    ).toBe('https://conteudo.example.com');
  });
});

describe('resolveRevenueCatApiKey (spec 05, 5.12)', () => {
  // Chaves inventadas, só com o formato.
  const TEST_STORE = 'test_AbC123';
  const GOOGLE = 'goog_AbC123';

  it('sem chave: nula em qualquer ambiente', () => {
    for (const environment of ENVIRONMENTS) {
      for (const value of [undefined, null, '']) {
        expect(resolveRevenueCatApiKey(value, environment)).toBeNull();
      }
    }
  });

  it('no development, aceita a do Test Store', () => {
    expect(resolveRevenueCatApiKey(TEST_STORE, 'development')).toBe(TEST_STORE);
  });

  it('na produção, só a do Google Play', () => {
    expect(resolveRevenueCatApiKey(GOOGLE, 'production')).toBe(GOOGLE);
    expect(() => resolveRevenueCatApiKey(TEST_STORE, 'production')).toThrow(
      'A produção só aceita a chave do RevenueCat para o Google Play',
    );
  });

  it('a prévia não aceita chave nenhuma: usa o serviço falso', () => {
    for (const value of [TEST_STORE, GOOGLE]) {
      expect(() => resolveRevenueCatApiKey(value, 'preview')).toThrow('A prévia não usa chave');
    }
  });

  it('recusa valor que não é texto ou tem espaço', () => {
    for (const value of [1, {}, 'goog_ abc', 'goog_abc\n', 'goog_\tabc']) {
      expect(() => resolveRevenueCatApiKey(value, 'production')).toThrow(
        'Chave do RevenueCat inválida',
      );
    }
  });

  it('resolveVariant lê a chave do extra', () => {
    expect(
      resolveVariant({ environment: 'development', revenueCatApiKey: TEST_STORE }).revenueCatApiKey,
    ).toBe(TEST_STORE);
    expect(resolveVariant({ environment: 'preview' }).revenueCatApiKey).toBeNull();
  });
});

describe('resolveLegalUrl (spec 05, 5.5)', () => {
  it('aceita https', () => {
    expect(resolveLegalUrl('https://exemplo.com.br/termos', 'termsUrl')).toBe(
      'https://exemplo.com.br/termos',
    );
  });

  it('sem endereço: nulo (a tela mostra "em preparação")', () => {
    expect(resolveLegalUrl(undefined, 'termsUrl')).toBeNull();
    expect(resolveLegalUrl('', 'termsUrl')).toBeNull();
    expect(resolveLegalUrl(null, 'termsUrl')).toBeNull();
  });

  it('recusa http, texto qualquer e outros tipos, citando o campo', () => {
    expect(() => resolveLegalUrl('http://exemplo.com.br/termos', 'termsUrl')).toThrow(/termsUrl/);
    expect(() => resolveLegalUrl('exemplo.com.br', 'privacyPolicyUrl')).toThrow(/privacyPolicyUrl/);
    expect(() => resolveLegalUrl(42, 'termsUrl')).toThrow(/termsUrl/);
  });

  it('a variante leva os dois endereços', () => {
    const resolved = resolveVariant({
      environment: 'production',
      termsUrl: 'https://exemplo.com.br/termos',
      privacyPolicyUrl: 'https://exemplo.com.br/privacidade',
    });
    expect([resolved.termsUrl, resolved.privacyPolicyUrl]).toEqual([
      'https://exemplo.com.br/termos',
      'https://exemplo.com.br/privacidade',
    ]);
  });
});
