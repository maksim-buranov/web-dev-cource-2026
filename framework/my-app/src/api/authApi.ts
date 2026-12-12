import { login } from '../lib/auth';
import type { Credentials, LoginResult } from '../lib/types';

/** Адрес API. Такого сервера нет — это учебный вызов к несуществующему API */
export const LOGIN_URL = '/api/login';
export const MOCK_DELAY = 800;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

function isLoginResult(value: unknown): value is LoginResult {
  return typeof value === 'object' && value !== null && 'ok' in value;
}

/**
 * Отправляет логин и пароль на сервер.
 * Сервера нет: запрос падает (сеть) или возвращает 404, и тогда
 * ответ «сервера» имитируется локально — с задержкой и проверкой пары.
 */
export async function loginRequest(credentials: Credentials): Promise<LoginResult> {
  try {
    const response = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (response.ok) {
      const data: unknown = await response.json();
      if (isLoginResult(data)) return data;
    }
  } catch {
    // Сервер недоступен — переходим к имитации
  }

  await wait(MOCK_DELAY);
  return login(credentials);
}
