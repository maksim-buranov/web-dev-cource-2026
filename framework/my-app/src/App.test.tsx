import { screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { useAuthStore } from './store/authStore';
import { mockServer, renderWithRouter, resetAuthStore } from './test/utils';

const fill = async (
  user: ReturnType<typeof renderWithRouter>['user'],
  email: string,
  password: string,
): Promise<void> => {
  if (email) await user.type(screen.getByLabelText('Email'), email);
  if (password) await user.type(screen.getByLabelText('Пароль'), password);
};

describe('приложение', () => {
  beforeEach(() => {
    resetAuthStore();
    mockServer();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('показывает форму входа на главной', () => {
    renderWithRouter(<App />);
    expect(screen.getByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toHaveTextContent('dodopizza');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('2026');
  });

  it('сразу показывает ошибку формата email, не обращаясь к серверу', async () => {
    const { user } = renderWithRouter(<App />);
    await fill(user, 'bad', 'Qwerty123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByRole('status')).toHaveTextContent('Введите корректный email');
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Email')).toHaveFocus();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('проверяет пароль', async () => {
    const { user } = renderWithRouter(<App />);
    await fill(user, 'admin@example.com', 'short');
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByRole('status')).toHaveTextContent('не короче 8 символов');
    expect(screen.getByLabelText('Пароль')).toHaveFocus();
  });

  it('снимает подсветку ошибки, когда пользователь исправляет поле', async () => {
    const { user } = renderWithRouter(<App />);
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    await user.type(screen.getByLabelText('Email'), 'a');
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-invalid');
  });

  it('не пускает с неверной парой', async () => {
    const { user } = renderWithRouter(<App />);
    await fill(user, 'admin@example.com', 'Wrong1234');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Неверный email или пароль')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('aria-invalid', 'true');
  });

  it('пускает с верной парой, открывает кабинет и сохраняет только email', async () => {
    const { user } = renderWithRouter(<App />);
    await fill(user, 'admin@example.com', 'Qwerty123');
    await user.click(screen.getByRole('checkbox', { name: 'Сохранять сессию' }));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByRole('heading', { name: 'Личный кабинет' })).toBeInTheDocument();
    expect(screen.getByText('admin@example.com')).toBeInTheDocument();
    expect(localStorage.getItem('savedEmail')).toBe('admin@example.com');
    expect(JSON.stringify(Object.entries(localStorage))).not.toContain('Qwerty123');
  });

  it('без галочки сохраняет сессию только до закрытия вкладки', async () => {
    const { user } = renderWithRouter(<App />);
    await fill(user, 'admin@example.com', 'Qwerty123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await screen.findByRole('heading', { name: 'Личный кабинет' });
    expect(sessionStorage.getItem('savedEmail')).toBe('admin@example.com');
    expect(localStorage.getItem('savedEmail')).toBeNull();
  });

  it('«Выйти» возвращает на форму и очищает сессию', async () => {
    useAuthStore.setState({ user: { email: 'admin@example.com' } });
    sessionStorage.setItem('savedEmail', 'admin@example.com');
    const { user } = renderWithRouter(<App />, '/profile');

    await user.click(screen.getByRole('button', { name: 'Выйти' }));
    expect(screen.getByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Вы вышли из аккаунта');
    expect(sessionStorage.getItem('savedEmail')).toBeNull();
  });

  it('не пускает в кабинет без входа', () => {
    renderWithRouter(<App />, '/profile');
    expect(screen.getByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
  });

  it('сообщает, что вход через соцсеть не подключён', async () => {
    const { user } = renderWithRouter(<App />);
    await user.click(screen.getByRole('button', { name: /Google/ }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Вход через Google пока не подключён');
    });
  });

  it('показывает 404 на неизвестной странице', () => {
    renderWithRouter(<App />, '/nope');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });
});
