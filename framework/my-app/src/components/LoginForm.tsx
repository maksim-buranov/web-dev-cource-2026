import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type SubmitEvent as ReactSubmitEvent,
} from 'react';
import { validateEmail, validatePassword } from '../lib/validation';
import { useAuthStore } from '../store/authStore';
import { Button } from './Button';
import { Checkbox } from './Checkbox';
import { TextField } from './TextField';

export function LoginForm(): ReactNode {
  const titleId = useId();
  const status = useAuthStore((state) => state.status);
  const errorField = useAuthStore((state) => state.errorField);
  const attempt = useAuthStore((state) => state.attempt);
  const savedRemember = useAuthStore((state) => state.remember);
  const login = useAuthStore((state) => state.login);
  const showError = useAuthStore((state) => state.showError);
  const clearError = useAuthStore((state) => state.clearError);

  // Значения полей — локальное состояние формы, другим компонентам они не нужны
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(savedRemember);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // После ошибки переводим фокус в поле, которое нужно исправить
  useEffect(() => {
    if (errorField === 'email' || errorField === 'both') emailRef.current?.focus();
    else if (errorField === 'password') passwordRef.current?.focus();
  }, [errorField, attempt]);

  const handleSubmit = (event: ReactSubmitEvent<HTMLFormElement>): void => {
    event.preventDefault(); // не перезагружать страницу

    const emailCheck = validateEmail(email.trim());
    if (!emailCheck.valid) {
      showError(emailCheck.error, 'email');
      return;
    }
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      showError(passwordCheck.error, 'password');
      return;
    }

    void login({ email, password }, remember);
  };

  const handleChange =
    (setter: (value: string) => void) =>
    (event: { target: { value: string } }): void => {
      setter(event.target.value);
      if (errorField) clearError();
    };

  const isInvalid = (field: 'email' | 'password'): boolean =>
    errorField === field || errorField === 'both';

  return (
    <>
      <h2 id={titleId}>Войти, используя пароль</h2>
      <form className="login-form" aria-labelledby={titleId} noValidate onSubmit={handleSubmit}>
        <TextField
          ref={emailRef}
          label="Email"
          name="email"
          type="email"
          placeholder="введите email"
          autoComplete="email"
          required
          hint="Например: name@example.com"
          value={email}
          onChange={handleChange(setEmail)}
          invalid={isInvalid('email')}
          shakeKey={attempt}
        />
        <TextField
          ref={passwordRef}
          label="Пароль"
          name="password"
          type="password"
          placeholder="введите пароль"
          autoComplete="current-password"
          required
          minLength={8}
          hint="Не короче 8 символов, хотя бы одна цифра"
          value={password}
          onChange={handleChange(setPassword)}
          invalid={isInvalid('password')}
          shakeKey={attempt}
        />
        <Checkbox label="Сохранять сессию" checked={remember} onChange={setRemember} />
        <Button type="submit" variant="primary" loading={status === 'loading'}>
          Войти
        </Button>
      </form>
    </>
  );
}
