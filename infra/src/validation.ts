import type { ValidationResult } from './types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;

const ok: ValidationResult = { valid: true };
const fail = (error: string): ValidationResult => ({ valid: false, error });

export const validateEmail = (value: string): ValidationResult => {
  if (!value) return fail('Введите email');
  return EMAIL_PATTERN.test(value) ? ok : fail('Введите корректный email');
};

export const validatePassword = (value: string): ValidationResult => {
  if (!value) return fail('Введите пароль');
  if (value.length < MIN_PASSWORD_LENGTH) {
    return fail(`Пароль должен быть не короче ${String(MIN_PASSWORD_LENGTH)} символов`);
  }
  if (!/\d/.test(value)) return fail('В пароле должна быть хотя бы одна цифра');
  return ok;
};
