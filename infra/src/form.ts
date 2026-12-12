import { login } from './auth';
import { letItSnow } from './snow';
import type { LoginStorage } from './storage';
import type { FieldName, SocialProvider } from './types';

const SOCIAL_NAMES: Record<SocialProvider, string> = {
  google: 'Google',
  yandex: 'Яндекс',
};

function isSocialProvider(value: string | undefined): value is SocialProvider {
  return value === 'google' || value === 'yandex';
}

// Поиск элемента: если его нет, сразу понятная ошибка
function getElement<T extends HTMLElement>(root: Document, id: string, type: new () => T): T {
  const element = root.getElementById(id);
  if (!(element instanceof type)) {
    throw new Error(`Не найден элемент с id="${id}"`);
  }
  return element;
}

interface FormOptions {
  storage: LoginStorage;
  /** Задержка, имитирующая запрос к серверу, мс */
  delay?: number;
}

export function initLoginForm(root: Document, { storage, delay = 800 }: FormOptions): void {
  const win = root.defaultView ?? window;

  // Элементы страницы
  const card = getElement(root, 'login-card', win.HTMLElement);
  const form = getElement(root, 'login-form', win.HTMLFormElement);
  const emailInput = getElement(root, 'email', win.HTMLInputElement);
  const passwordInput = getElement(root, 'password', win.HTMLInputElement);
  const rememberCheckbox = getElement(root, 'remember', win.HTMLInputElement);
  const submitBtn = getElement(root, 'submit-btn', win.HTMLButtonElement);
  const message = getElement(root, 'message', win.HTMLElement);
  const welcome = getElement(root, 'welcome', win.HTMLElement);
  const welcomeEmail = getElement(root, 'welcome-email', win.HTMLElement);
  const logoutBtn = getElement(root, 'logout-btn', win.HTMLButtonElement);
  const snow = getElement(root, 'snow', win.HTMLElement);
  const socialButtons = root.querySelectorAll<HTMLButtonElement>('[data-provider]');

  const inputs: Record<FieldName, HTMLInputElement> = {
    email: emailInput,
    password: passwordInput,
  };

  // Именованные функции

  function showMessage(text: string, isSuccess = false): void {
    message.textContent = text;
    message.classList.toggle('success', isSuccess);
  }

  // Перезапускаем «дрожание», даже если класс уже стоит
  function markError(input: HTMLInputElement): void {
    input.classList.remove('error');
    input.getBoundingClientRect(); // заставляем браузер пересчитать стили
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
  }

  function clearErrors(): void {
    for (const input of Object.values(inputs)) {
      input.classList.remove('error');
      input.removeAttribute('aria-invalid');
    }
  }

  function showWelcome(email: string): void {
    welcomeEmail.textContent = email;
    form.hidden = true;
    welcome.hidden = false;
    card.classList.add('logged-in');
    logoutBtn.focus();
  }

  function showForm(): void {
    welcome.hidden = true;
    form.hidden = false;
    card.classList.remove('logged-in');
  }

  function setLoading(isLoading: boolean): void {
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('loading', isLoading);
    submitBtn.setAttribute('aria-busy', String(isLoading));
  }

  function handleSubmit(event: SubmitEvent): void {
    event.preventDefault(); // не перезагружать страницу
    clearErrors();

    const credentials = { email: emailInput.value, password: passwordInput.value };

    // Ошибки формата показываем сразу, без «запроса к серверу»
    const formatCheck = login(credentials);
    if (!formatCheck.ok && formatCheck.field !== 'both') {
      const input = inputs[formatCheck.field];
      markError(input);
      showMessage(formatCheck.error);
      input.focus();
      return;
    }

    setLoading(true);
    showMessage('Проверяем данные…');

    setTimeout(() => {
      setLoading(false);
      if (formatCheck.ok) {
        storage.save(formatCheck.email, rememberCheckbox.checked ? 'local' : 'session');
        showMessage('Вход выполнен успешно!', true);
        passwordInput.value = '';
        letItSnow(snow, 40);
        showWelcome(formatCheck.email);
      } else {
        markError(emailInput);
        markError(passwordInput);
        showMessage(formatCheck.error);
      }
    }, delay);
  }

  function handleLogout(): void {
    storage.clear();
    showForm();
    showMessage('Вы вышли из аккаунта', true);
    emailInput.focus();
  }

  function restoreLogin(): void {
    const saved = storage.load();
    if (saved) {
      emailInput.value = saved.email;
      rememberCheckbox.checked = saved.kind === 'local';
      showWelcome(saved.email);
    }
  }

  // Стрелочные функции

  // Снимаем красную подсветку, когда пользователь начал исправлять
  const clearError = (event: Event): void => {
    if (event.target instanceof win.HTMLInputElement) {
      event.target.classList.remove('error');
      event.target.removeAttribute('aria-invalid');
    }
    showMessage('');
  };

  const handleSocialClick = (event: MouseEvent): void => {
    if (!(event.currentTarget instanceof win.HTMLButtonElement)) return;
    const provider = event.currentTarget.dataset['provider'];
    if (isSocialProvider(provider)) {
      showMessage(`Вход через ${SOCIAL_NAMES[provider]} пока не подключён`);
    }
  };

  // Обработчики событий
  form.addEventListener('submit', handleSubmit);
  emailInput.addEventListener('input', clearError);
  passwordInput.addEventListener('input', clearError);
  logoutBtn.addEventListener('click', handleLogout);
  socialButtons.forEach((btn) => {
    btn.addEventListener('click', handleSocialClick);
  });

  restoreLogin();
}
