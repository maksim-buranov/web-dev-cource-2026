import type { Credentials, LoginResult } from './types';
import { validateEmail, validatePassword } from './validation';

// Правильная пара (захардкожена по заданию)
export const CORRECT_CREDENTIALS: Readonly<Credentials> = {
  email: 'admin@example.com',
  password: 'Qwerty123',
};

/** Проверяет формат полей, а потом сравнивает с правильной парой */
export function login(input: Credentials): LoginResult {
  const email = input.email.trim();

  const emailCheck = validateEmail(email);
  if (!emailCheck.valid) return { ok: false, field: 'email', error: emailCheck.error };

  const passwordCheck = validatePassword(input.password);
  if (!passwordCheck.valid) return { ok: false, field: 'password', error: passwordCheck.error };

  if (email === CORRECT_CREDENTIALS.email && input.password === CORRECT_CREDENTIALS.password) {
    return { ok: true, email };
  }
  return { ok: false, field: 'both', error: 'Неверный email или пароль' };
}
