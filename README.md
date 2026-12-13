# Искра

Учебное приложение для записи идей. React + Vite, Mantine, JavaScript; данные сохраняются в `localStorage` текущего браузера.

## Запуск

```sh
npm ci
npm run dev
```

Откройте адрес, напечатанный Vite (обычно http://127.0.0.1:5173). Для просмотра собранной версии выполните `npm run build`, затем `npm run preview` и откройте адрес Vite Preview. Разные origin (например, `127.0.0.1`, `localhost` и GitHub Pages) имеют отдельные хранилища.

## Проверки

```sh
npm test       # 7 модульных тестов, включая auth и localStorage
npm run test:e2e # Playwright: production build через Vite Preview
npm run build
```

Для первого запуска браузерных тестов установите Chromium: `npx playwright install chromium`. Команда сама собирает приложение, а Playwright запускает и останавливает Vite Preview на `127.0.0.1:4173`. Каждый тест выполняется в новом browser context с отдельным `localStorage`.

## GitHub Pages

Vite собран с base path `/iskra-app/` для репозитория [linolinuum/iskra-app](https://github.com/linolinuum/iskra-app). Workflow `.github/workflows/pages.yml` на push в `main` запускает unit-тесты, собирает сайт, гоняет браузерные проверки и публикует Pages только при их успехе. Адрес будет `https://linolinuum.github.io/iskra-app/` после настройки GitHub Pages и успешного workflow; публикация в этом репозитории здесь не выполнялась.

## Учебный вход и хранение

Демонстрационные данные: логин `iskra`, пароль `iskra2026`. Это mock-вход для показа интерфейса, а не система аккаунтов: пароль находится в публичном JavaScript, сессия подделывается, а идеи доступны в `localStorage` этому браузеру. Не храните здесь секретные, личные или чувствительные данные. Подробности и ограничения: [аудит безопасности](SECURITY_AUDIT.md).

Приложение позволяет записывать идеи, менять их статусы и выбирать сохранённую идею для вдохновения. Исходные требования и дизайн описаны в [PRD.md](PRD.md) и [DESIGN.md](DESIGN.md); актуальные проверки — в [docs/TESTING.md](docs/TESTING.md).
