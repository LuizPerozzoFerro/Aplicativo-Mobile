import { SQLiteStorage } from 'expo-sqlite/kv-store';

import {
  parseFakeSubscriptionState,
  type FakeSubscriptionStorage,
} from './FakeSubscriptionService';
import { isDevSubscriptionChoice, type DevSubscriptionChoice } from './selection';

// Onde ficam a escolha do serviço (development) e a "compra" do serviço falso
// (development e prévia): no arquivo das ferramentas de teste do armazenamento
// chave-valor do expo-sqlite, o mesmo da simulação de streak (já instalado; fora
// do banco do app e do backup). Não guarda nada do usuário.

const DATABASE = 'quedo-dev-tools.db';
const CHOICE_KEY = 'subscription-service';
const FAKE_KEY = 'fake-subscription';

let storage: SQLiteStorage | null = null;

/** Cria o armazenamento só no primeiro uso: na produção, nunca. */
function store(): SQLiteStorage {
  storage ??= new SQLiteStorage(DATABASE);
  return storage;
}

export const devSubscriptionChoice = {
  read(): DevSubscriptionChoice | null {
    const value = store().getItemSync(CHOICE_KEY);
    return isDevSubscriptionChoice(value) ? value : null;
  },
  save(choice: DevSubscriptionChoice): void {
    store().setItemSync(CHOICE_KEY, choice);
  },
};

export const fakeSubscriptionStorage: FakeSubscriptionStorage = {
  read: () => parseFakeSubscriptionState(store().getItemSync(FAKE_KEY)),
  write: (state) => store().setItemSync(FAKE_KEY, JSON.stringify(state)),
};
