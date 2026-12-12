/** Данные, которые пользователь вводит в форму */
export interface Credentials {
  email: string;
  password: string;
}

/** Результат проверки поля: либо всё хорошо, либо текст ошибки */
export type ValidationResult = { valid: true } | { valid: false; error: string };

/** Какие поля формы могут содержать ошибку */
export type FieldName = keyof Credentials;

/** Результат попытки входа */
export type LoginResult =
  { ok: true; email: string } | { ok: false; field: FieldName | 'both'; error: string };

/** Где храним логин: до закрытия браузера или до закрытия вкладки */
export type StorageKind = 'local' | 'session';

/** Минимальный интерфейс хранилища: подходит и localStorage, и sessionStorage */
export type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** Провайдеры входа через соцсети */
export type SocialProvider = 'google' | 'yandex';

/** Пользователь, который вошёл */
export interface User {
  email: string;
}
