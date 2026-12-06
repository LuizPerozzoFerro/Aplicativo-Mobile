// Preparação comum dos testes em Jest.

// Nos testes não há app.config avaliado pela CLI, e o src/config/variant.ts
// lança erro sem `expoConfig.extra.environment`. Os testes rodam como
// `development`; quem precisar de outro ambiente usa `resolveVariant` direto.
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { extra: { environment: 'development' } } },
}));

// O SDK do RevenueCat (spec 05) é ESM com código nativo e não carrega no Jest.
// Esta simulação tem os valores reais dos enums usados pelo app; cada teste
// define o comportamento das funções com jest.mocked(Purchases.<função>).
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: {
    configure: jest.fn(),
    isConfigured: jest.fn(async () => false),
    setLogLevel: jest.fn(async () => undefined),
    setLogHandler: jest.fn(),
    addCustomerInfoUpdateListener: jest.fn(),
    removeCustomerInfoUpdateListener: jest.fn(),
    getCustomerInfo: jest.fn(),
    getOfferings: jest.fn(),
    purchasePackage: jest.fn(),
    restorePurchases: jest.fn(),
  },
  LOG_LEVEL: { VERBOSE: 'VERBOSE', DEBUG: 'DEBUG', INFO: 'INFO', WARN: 'WARN', ERROR: 'ERROR' },
  DEVICE_IDENTIFIER_COLLECTION_MODE: {
    AUTOMATIC: 'AUTOMATIC',
    FUNCTIONAL: 'FUNCTIONAL',
    MANUAL_ONLY: 'MANUAL_ONLY',
  },
  PACKAGE_TYPE: {
    UNKNOWN: 'UNKNOWN',
    CUSTOM: 'CUSTOM',
    LIFETIME: 'LIFETIME',
    ANNUAL: 'ANNUAL',
    SIX_MONTH: 'SIX_MONTH',
    THREE_MONTH: 'THREE_MONTH',
    TWO_MONTH: 'TWO_MONTH',
    MONTHLY: 'MONTHLY',
    WEEKLY: 'WEEKLY',
  },
  PURCHASES_ERROR_CODE: {
    UNKNOWN_ERROR: '0',
    PURCHASE_CANCELLED_ERROR: '1',
    STORE_PROBLEM_ERROR: '2',
    PURCHASE_NOT_ALLOWED_ERROR: '3',
    PURCHASE_INVALID_ERROR: '4',
    PRODUCT_NOT_AVAILABLE_FOR_PURCHASE_ERROR: '5',
    PRODUCT_ALREADY_PURCHASED_ERROR: '6',
    RECEIPT_ALREADY_IN_USE_ERROR: '7',
    NETWORK_ERROR: '10',
    INVALID_CREDENTIALS_ERROR: '11',
    INSUFFICIENT_PERMISSIONS_ERROR: '19',
    PAYMENT_PENDING_ERROR: '20',
    CONFIGURATION_ERROR: '23',
    PRODUCT_REQUEST_TIMED_OUT_ERROR: '32',
    API_ENDPOINT_BLOCKED: '33',
    OFFLINE_CONNECTION_ERROR: '35',
    TEST_STORE_SIMULATED_PURCHASE_ERROR: '42',
  },
}));

// O armazenamento das ferramentas de teste da assinatura usa o chave-valor do
// expo-sqlite, que não roda no Jest: aqui fica em memória, vazio a cada arquivo.
// Sem chave do RevenueCat nos testes, o app usa o serviço falso.
jest.mock('./src/subscription/testStore', () => {
  let choice: string | null = null;
  let fake: unknown = null;
  return {
    devSubscriptionChoice: {
      read: () => choice,
      save: (value: string) => {
        choice = value;
      },
    },
    fakeSubscriptionStorage: {
      read: () => fake,
      write: (state: unknown) => {
        fake = state;
      },
    },
  };
});
