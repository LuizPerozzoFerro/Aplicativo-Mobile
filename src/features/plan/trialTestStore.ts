import { SQLiteStorage } from 'expo-sqlite/kv-store';

import type { Trial } from '@/domain/plan';

// Onde a ferramenta "Encurtar o teste" (spec 05, 5.12) guarda o teste original,
// para o "Voltar ao teste original" funcionar mesmo depois de fechar o app. No
// arquivo das ferramentas de teste do armazenamento chave-valor do expo-sqlite
// (o mesmo da simulação de streak; fora do banco do app e do backup). Só a tela
// de conferência do development usa.

const DATABASE = 'quedo-dev-tools.db';
const KEY = 'trial-original';

let storage: SQLiteStorage | null = null;

/** Cria o armazenamento só no primeiro uso: fora do development, nunca. */
function store(): SQLiteStorage {
  storage ??= new SQLiteStorage(DATABASE);
  return storage;
}

/** Lê o teste guardado; qualquer coisa fora do formato vale como nada. */
export function parseStoredTrial(raw: string | null): Trial | null {
  if (raw === null) return null;
  try {
    const value = JSON.parse(raw) as { startedAt?: unknown; endsAt?: unknown };
    if (typeof value.startedAt !== 'number' || typeof value.endsAt !== 'number') return null;
    return { startedAt: new Date(value.startedAt), endsAt: new Date(value.endsAt) };
  } catch {
    return null;
  }
}

export const trialTestStore = {
  read(): Trial | null {
    return parseStoredTrial(store().getItemSync(KEY));
  },
  save(trial: Trial): void {
    store().setItemSync(
      KEY,
      JSON.stringify({ startedAt: trial.startedAt.getTime(), endsAt: trial.endsAt.getTime() }),
    );
  },
  clear(): void {
    store().removeItemSync(KEY);
  },
};
