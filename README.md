# Форма авторизации — самостоятельная работа «Разработка на JS» (2026)

Одна и та же интерактивная форма входа, сделанная тремя способами. Каждый способ лежит в отдельной папке, поэтому видно, как менялся проект. Во всех трёх частях форма выглядит и работает одинаково.

| Папка | Что внутри | README и ответы на ❓ |
|---|---|---|
| [`native/`](native) | чистые HTML, CSS и JavaScript без сборки и зависимостей | [native/README.md](native/README.md) |
| [`infra/`](infra) | то же на TypeScript: Yarn, Vite, ESLint, Prettier, тесты Vitest | [infra/README.md](infra/README.md) |
| [`framework/`](framework) | то же на React: Zustand, React Router, Testing Library | [framework/README.md](framework/README.md) |

**Тестовые данные для входа:** `admin@example.com` / `Qwerty123`

## Что умеет форма

- Вход через соцсети (кнопки-заглушки), email и пароль, галочка «Сохранять сессию».
- Проверка формата email и пароля, сообщения об ошибках, подсветка и «дрожание» неверного поля.
- Проверка правильной пары логин/пароль, загрузка во время проверки.
- Запоминание входа: сохраняется только email, пароль не хранится нигде.
- Адаптивная вёрстка, доступность для клавиатуры и скринридеров, снег на фоне.

## Запуск

Проект рассчитан на Unix-системы: macOS или Linux. На Windows используйте Git Bash.

### Часть 1. native

Откройте `native/index.html` в браузере. Или запустите статический сервер и откройте http://localhost:8080:

```bash
cd native && python3 -m http.server 8080
```

### Часть 2. infra

Нужны Node.js 24 (`nvm use`) и Yarn 4 (`corepack enable`).

```bash
cd infra
nvm use
corepack enable
yarn install
yarn serve
```

### Часть 3. framework

```bash
cd framework/my-app
nvm use
corepack enable
yarn install
yarn serve
```

В частях 2 и 3 есть одинаковые команды для проверки кода:

| Команда | Что делает |
|---|---|
| `yarn typecheck` | проверка типов |
| `yarn lint` | проверка кода линтером |
| `yarn format:check` | проверка форматирования |
| `yarn test` | тесты |
| `yarn build` | сборка |

Подробнее — в README каждой части.
