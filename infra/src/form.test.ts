import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import html from './index.html?raw';
import { initLoginForm } from './form';
import { createLoginStorage } from './storage';

const DELAY = 800;

function byId(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Нет элемента #${id}`);
  return element;
}

const input = (id: string): HTMLInputElement => byId(id) as HTMLInputElement;
const button = (id: string): HTMLButtonElement => byId(id) as HTMLButtonElement;

// Все значения из хранилища — чтобы убедиться, что пароль туда не попал
function storedValues(storage: Storage): string[] {
  const values: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key !== null) values.push(storage.getItem(key) ?? '');
  }
  return values;
}

function submit(email: string, password: string, remember = false): void {
  input('email').value = email;
  input('password').value = password;
  input('remember').checked = remember;
  (byId('login-form') as HTMLFormElement).requestSubmit();
}

const message = (): string | null => byId('message').textContent;

describe('форма входа', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.innerHTML = new DOMParser().parseFromString(
      html,
      'text/html',
    ).documentElement.innerHTML;
    const storage = createLoginStorage({ local: localStorage, session: sessionStorage });
    initLoginForm(document, { storage, delay: DELAY });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('сразу показывает ошибку формата email и подсвечивает поле', () => {
    submit('bad', 'Qwerty123');
    expect(message()).toBe('Введите корректный email');
    expect(byId('email').classList.contains('error')).toBe(true);
    expect(byId('email').getAttribute('aria-invalid')).toBe('true');
  });

  it('пока идёт проверка, блокирует кнопку', () => {
    submit('admin@example.com', 'Qwerty123');
    expect(button('submit-btn').disabled).toBe(true);
    expect(message()).toBe('Проверяем данные…');
  });

  it('при неверной паре показывает ошибку', () => {
    submit('admin@example.com', 'Wrong1234');
    vi.advanceTimersByTime(DELAY);
    expect(message()).toBe('Неверный email или пароль');
    expect(button('submit-btn').disabled).toBe(false);
  });

  it('при верной паре показывает приветствие и сохраняет только email', () => {
    submit('admin@example.com', 'Qwerty123', true);
    vi.advanceTimersByTime(DELAY);
    expect(message()).toBe('Вход выполнен успешно!');
    expect(byId('welcome').hidden).toBe(false);
    expect(byId('welcome-email').textContent).toBe('admin@example.com');
    expect(localStorage.getItem('savedEmail')).toBe('admin@example.com');
    expect([...storedValues(localStorage), ...storedValues(sessionStorage)]).not.toContain(
      'Qwerty123',
    );
  });

  it('кнопка «Выйти» очищает хранилище и возвращает форму', () => {
    submit('admin@example.com', 'Qwerty123');
    vi.advanceTimersByTime(DELAY);
    byId('logout-btn').click();
    expect(byId('login-form').hidden).toBe(false);
    expect(sessionStorage.length).toBe(0);
  });

  it('кнопка соцсети сообщает, что вход не подключён', () => {
    document.querySelector<HTMLButtonElement>('[data-provider="yandex"]')?.click();
    expect(message()).toBe('Вход через Яндекс пока не подключён');
  });
});
