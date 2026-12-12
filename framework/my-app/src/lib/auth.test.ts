import { describe, expect, it } from 'vitest';
import { CORRECT_CREDENTIALS, login } from './auth';

describe('login', () => {
  it('пускает с правильной парой', () => {
    expect(login(CORRECT_CREDENTIALS)).toEqual({ ok: true, email: CORRECT_CREDENTIALS.email });
  });

  it('обрезает пробелы вокруг email', () => {
    const result = login({ ...CORRECT_CREDENTIALS, email: '  admin@example.com ' });
    expect(result.ok).toBe(true);
  });

  it('сначала проверяет формат email', () => {
    expect(login({ email: 'bad', password: 'Qwerty123' })).toMatchObject({
      ok: false,
      field: 'email',
    });
  });

  it('потом проверяет формат пароля', () => {
    expect(login({ email: 'admin@example.com', password: '123' })).toMatchObject({
      ok: false,
      field: 'password',
    });
  });

  it('не пускает с неверной парой', () => {
    expect(login({ email: 'admin@example.com', password: 'Wrong1234' })).toEqual({
      ok: false,
      field: 'both',
      error: 'Неверный email или пароль',
    });
  });
});
