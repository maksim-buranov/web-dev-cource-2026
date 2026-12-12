import { create } from 'zustand';
import { loginRequest } from '../api/authApi';
import { createLoginStorage, type LoginStorage } from '../lib/storage';
import type { Credentials, FieldName, User } from '../lib/types';

export type AuthStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AuthState {
  user: User | null;
  status: AuthStatus;
  message: string;
  /** Какое поле подсветить красным после ответа сервера */
  errorField: FieldName | 'both' | null;
  /** Сохранять ли сессию после закрытия браузера */
  remember: boolean;
  /** Номер попытки с ошибкой — чтобы заново запускать «дрожание» поля */
  attempt: number;

  login: (credentials: Credentials, remember: boolean) => Promise<void>;
  logout: () => void;
  /** Ошибка, найденная ещё до запроса (например, неверный формат email) */
  showError: (message: string, field?: FieldName) => void;
  showInfo: (message: string) => void;
  clearError: () => void;
}

export function createAuthStore(storage: LoginStorage) {
  const saved = storage.load();

  return create<AuthState>()((set) => ({
    user: saved ? { email: saved.email } : null,
    status: 'idle',
    message: '',
    errorField: null,
    remember: saved?.kind === 'local',
    attempt: 0,

    login: async (credentials, remember) => {
      set({ status: 'loading', message: 'Проверяем данные…', errorField: null, remember });
      const result = await loginRequest(credentials);

      if (result.ok) {
        storage.save(result.email, remember ? 'local' : 'session');
        set({
          user: { email: result.email },
          status: 'success',
          message: 'Вход выполнен успешно!',
        });
      } else {
        set((state) => ({
          status: 'error',
          message: result.error,
          errorField: result.field,
          attempt: state.attempt + 1,
        }));
      }
    },

    logout: () => {
      storage.clear();
      set({ user: null, status: 'success', message: 'Вы вышли из аккаунта', errorField: null });
    },

    showError: (message, field) => {
      set((state) => ({
        status: 'error',
        message,
        errorField: field ?? null,
        attempt: state.attempt + 1,
      }));
    },

    showInfo: (message) => {
      set({ status: 'idle', message, errorField: null });
    },

    clearError: () => {
      set({ message: '', status: 'idle', errorField: null });
    },
  }));
}

export const useAuthStore = createAuthStore(
  createLoginStorage({ local: localStorage, session: sessionStorage }),
);
