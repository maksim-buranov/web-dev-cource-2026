import { beforeEach, describe, expect, it } from 'vitest';
import { createLoginStorage, STORAGE_KEY, type LoginStorage } from './storage';
import type { KeyValueStorage } from './types';

// Простое хранилище в памяти вместо настоящего localStorage
function createMemoryStorage(): KeyValueStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value): void => {
      data.set(key, value);
    },
    removeItem: (key): void => {
      data.delete(key);
    },
  };
}

describe('createLoginStorage', () => {
  let local: ReturnType<typeof createMemoryStorage>;
  let session: ReturnType<typeof createMemoryStorage>;
  let storage: LoginStorage;

  beforeEach(() => {
    local = createMemoryStorage();
    session = createMemoryStorage();
    storage = createLoginStorage({ local, session });
  });

  it('с галочкой сохраняет логин в localStorage', () => {
    storage.save('a@b.ru', 'local');
    expect(local.data.get(STORAGE_KEY)).toBe('a@b.ru');
    expect(session.data.size).toBe(0);
  });

  it('без галочки сохраняет логин в sessionStorage', () => {
    storage.save('a@b.ru', 'session');
    expect(session.data.get(STORAGE_KEY)).toBe('a@b.ru');
    expect(local.data.size).toBe(0);
  });

  it('при повторном сохранении удаляет старую запись из другого хранилища', () => {
    storage.save('a@b.ru', 'local');
    storage.save('a@b.ru', 'session');
    expect(local.data.size).toBe(0);
  });

  it('загружает сохранённый логин и место хранения', () => {
    storage.save('a@b.ru', 'session');
    expect(storage.load()).toEqual({ email: 'a@b.ru', kind: 'session' });
  });

  it('возвращает null, если ничего не сохранено', () => {
    expect(storage.load()).toBeNull();
  });

  it('clear удаляет логин отовсюду', () => {
    storage.save('a@b.ru', 'local');
    storage.clear();
    expect(storage.load()).toBeNull();
  });
});
