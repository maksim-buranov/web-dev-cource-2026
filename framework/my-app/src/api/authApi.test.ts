import { afterEach, describe, expect, it, vi } from 'vitest';
import { LOGIN_URL, MOCK_DELAY, loginRequest } from './authApi';

const credentials = { email: 'admin@example.com', password: 'Qwerty123' };

describe('loginRequest', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('отправляет POST с логином и паролем', async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve(new Response(JSON.stringify({ ok: true, email: credentials.email }))),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(loginRequest(credentials)).resolves.toEqual({
      ok: true,
      email: credentials.email,
    });
    expect(fetchMock).toHaveBeenCalledWith(
      LOGIN_URL,
      expect.objectContaining({ method: 'POST', body: JSON.stringify(credentials) }),
    );
  });

  it('если сервера нет — имитирует ответ с задержкой', async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))),
    );

    const promise = loginRequest({ ...credentials, password: 'Wrong1234' });
    await vi.advanceTimersByTimeAsync(MOCK_DELAY);

    await expect(promise).resolves.toEqual({
      ok: false,
      field: 'both',
      error: 'Неверный email или пароль',
    });
  });

  it('если сервер ответил 404 — тоже имитирует ответ', async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response('', { status: 404 }))),
    );

    const promise = loginRequest(credentials);
    await vi.advanceTimersByTimeAsync(MOCK_DELAY);
    await expect(promise).resolves.toEqual({ ok: true, email: credentials.email });
  });
});
