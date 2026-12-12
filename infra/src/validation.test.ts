import { describe, expect, it } from 'vitest';
import { validateEmail, validatePassword } from './validation';

describe('validateEmail', () => {
  it('принимает корректный email', () => {
    expect(validateEmail('name@example.com')).toEqual({ valid: true });
  });

  it.each(['', 'name', 'name@', 'name@example', '@example.com', 'na me@example.com'])(
    'отклоняет "%s"',
    (value) => {
      expect(validateEmail(value).valid).toBe(false);
    },
  );

  it('просит ввести email, если поле пустое', () => {
    expect(validateEmail('')).toEqual({ valid: false, error: 'Введите email' });
  });
});

describe('validatePassword', () => {
  it('принимает пароль от 8 символов с цифрой', () => {
    expect(validatePassword('Qwerty123')).toEqual({ valid: true });
  });

  it('просит ввести пароль, если поле пустое', () => {
    expect(validatePassword('')).toEqual({ valid: false, error: 'Введите пароль' });
  });

  it('отклоняет слишком короткий пароль', () => {
    expect(validatePassword('Qwe1')).toEqual({
      valid: false,
      error: 'Пароль должен быть не короче 8 символов',
    });
  });

  it('отклоняет пароль без цифр', () => {
    expect(validatePassword('Qwertyui')).toEqual({
      valid: false,
      error: 'В пароле должна быть хотя бы одна цифра',
    });
  });
});
