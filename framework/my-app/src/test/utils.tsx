import { render, type RenderResult } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';
import { login } from '../lib/auth';
import type { Credentials } from '../lib/types';
import { useAuthStore } from '../store/authStore';

/** Сбрасывает глобальный стор в начальное состояние */
export function resetAuthStore(): void {
  useAuthStore.setState({
    user: null,
    status: 'idle',
    message: '',
    errorField: null,
    remember: false,
    attempt: 0,
  });
}

/** Подменяет fetch: «сервер» отвечает мгновенно, проверяя пару как настоящий */
export function mockServer(): void {
  vi.stubGlobal(
    'fetch',
    vi.fn((_url: string, init: RequestInit) => {
      const body = typeof init.body === 'string' ? init.body : '{}';
      const credentials = JSON.parse(body) as Credentials;
      return Promise.resolve(new Response(JSON.stringify(login(credentials))));
    }),
  );
}

/** Рендерит компонент внутри роутера, начиная с нужной страницы */
export function renderWithRouter(
  ui: ReactElement,
  route = '/',
): RenderResult & { user: UserEvent } {
  return {
    user: userEvent.setup(),
    ...render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>),
  };
}
