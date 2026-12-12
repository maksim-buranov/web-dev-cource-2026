import type { KeyValueStorage, StorageKind } from './types';

export const STORAGE_KEY = 'savedEmail';

interface Storages {
  local: KeyValueStorage;
  session: KeyValueStorage;
}

// Пароль НЕ сохраняем — только логин.
// «Сохранять сессию» → localStorage (переживает закрытие браузера),
// иначе → sessionStorage (живёт до закрытия вкладки).
export interface LoginStorage {
  save(email: string, kind: StorageKind): void;
  load(): { email: string; kind: StorageKind } | null;
  clear(): void;
}

export function createLoginStorage(storages: Storages): LoginStorage {
  function clear(): void {
    storages.local.removeItem(STORAGE_KEY);
    storages.session.removeItem(STORAGE_KEY);
  }

  return {
    save(email: string, kind: StorageKind): void {
      clear();
      storages[kind].setItem(STORAGE_KEY, email);
    },

    load(): { email: string; kind: StorageKind } | null {
      const local = storages.local.getItem(STORAGE_KEY);
      if (local) return { email: local, kind: 'local' };
      const session = storages.session.getItem(STORAGE_KEY);
      if (session) return { email: session, kind: 'session' };
      return null;
    },

    clear,
  };
}
