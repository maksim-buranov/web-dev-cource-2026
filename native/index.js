'use strict';

// Правильная пара (захардкожена по заданию)
const CORRECT_EMAIL = 'admin@example.com';
const CORRECT_PASSWORD = 'Qwerty123';
const STORAGE_KEY = 'savedEmail';

// Элементы страницы
const card = document.querySelector('.card');
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');
const submitBtn = document.getElementById('submit-btn');
const message = document.getElementById('message');
const welcome = document.getElementById('welcome');
const welcomeEmail = document.getElementById('welcome-email');
const logoutBtn = document.getElementById('logout-btn');
const socialButtons = document.querySelectorAll('[data-provider]');
const snow = document.getElementById('snow');

// Именованные функции

function showMessage(text, isSuccess = false) {
    message.textContent = text;
    message.classList.toggle('success', isSuccess);
}

// Перезапускаем «дрожание», даже если класс уже стоит
function markError(input) {
    input.classList.remove('error');
    void input.offsetWidth;
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
}

function clearErrors() {
    [emailInput, passwordInput].forEach((input) => {
        input.classList.remove('error');
        input.removeAttribute('aria-invalid');
    });
}

// Пароль НЕ сохраняем — только логин.
// «Сохранять сессию» → localStorage (переживает закрытие браузера),
// иначе → sessionStorage (живёт до закрытия вкладки).
function saveLogin(email) {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    const storage = rememberCheckbox.checked ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, email);
}

function getSavedLogin() {
    return localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
}

function showWelcome(email) {
    welcomeEmail.textContent = email;
    form.hidden = true;
    welcome.hidden = false;
    card.classList.add('logged-in');
    logoutBtn.focus();
}

function showForm() {
    welcome.hidden = true;
    form.hidden = false;
    card.classList.remove('logged-in');
}

function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('loading', isLoading);
    submitBtn.setAttribute('aria-busy', String(isLoading));
}

function handleSubmit(event) {
    event.preventDefault(); // не перезагружать страницу
    clearErrors();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // 1. Проверка формата
    const emailError = validateEmail(email);
    if (emailError) {
        markError(emailInput);
        showMessage(emailError);
        emailInput.focus();
        return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
        markError(passwordInput);
        showMessage(passwordError);
        passwordInput.focus();
        return;
    }

    // 2. Проверка правильности данных (имитируем запрос к серверу)
    setLoading(true);
    showMessage('Проверяем данные…');

    setTimeout(() => {
        setLoading(false);
        if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
            saveLogin(email);
            showMessage('Вход выполнен успешно!', true);
            passwordInput.value = '';
            letItSnow(40);
            showWelcome(email);
        } else {
            markError(emailInput);
            markError(passwordInput);
            showMessage('Неверный email или пароль');
        }
    }, 800);
}

function handleLogout() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    showForm();
    showMessage('Вы вышли из аккаунта', true);
    emailInput.focus();
}

function restoreLogin() {
    const savedEmail = getSavedLogin();
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = Boolean(localStorage.getItem(STORAGE_KEY));
        showWelcome(savedEmail);
    }
}

// Стрелочные функции

const validateEmail = (value) => {
    if (!value) return 'Введите email';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value) ? '' : 'Введите корректный email';
};

const validatePassword = (value) => {
    if (!value) return 'Введите пароль';
    if (value.length < 8) return 'Пароль должен быть не короче 8 символов';
    if (!/\d/.test(value)) return 'В пароле должна быть хотя бы одна цифра';
    return '';
};

// Снимаем красную подсветку, когда пользователь начал исправлять
const clearError = (event) => {
    event.target.classList.remove('error');
    event.target.removeAttribute('aria-invalid');
    showMessage('');
};

const handleSocialClick = (event) => {
    const provider = event.currentTarget.dataset.provider;
    const names = { google: 'Google', yandex: 'Яндекс' };
    showMessage(`Вход через ${names[provider]} пока не подключён`);
};

// Снежинки на фоне
const createSnowflake = () => {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${10 + Math.random() * 16}px`;
    flake.style.opacity = String(0.4 + Math.random() * 0.6);
    flake.style.animationDuration = `${5 + Math.random() * 7}s`;
    flake.addEventListener('animationend', () => flake.remove());
    snow.appendChild(flake);
};

const letItSnow = (count) => {
    for (let i = 0; i < count; i++) {
        setTimeout(createSnowflake, i * 60);
    }
};

// Обработчики событий
form.addEventListener('submit', handleSubmit);
emailInput.addEventListener('input', clearError);
passwordInput.addEventListener('input', clearError);
logoutBtn.addEventListener('click', handleLogout);
socialButtons.forEach((btn) => btn.addEventListener('click', handleSocialClick));

restoreLogin();
setInterval(createSnowflake, 700); // лёгкий фоновый снег
