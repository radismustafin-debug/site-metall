# СтальКаркас — сайт компании по каркасным зданиям из сварных металлоконструкций

Лидогенерирующий сайт под Яндекс.Директ: главная-лендинг, 7 посадочных страниц
по типам зданий, сервисные страницы, онлайн-калькулятор стоимости, портфолио,
блог и юридические документы.

## Стек

- **Frontend:** React 19 (CRA + craco), Tailwind CSS, shadcn/ui, react-router 7
- **Backend:** FastAPI + MongoDB (приём заявок), email-уведомления через Resend

## Структура страниц

| Раздел | URL |
|---|---|
| Главная (лендинг) | `/` |
| Посадочные под Директ | `/angary/`, `/sklady/`, `/proizvodstvennye-zdaniya/`, `/torgovye-tsentry/`, `/sto/`, `/selskohozyajstvennye/`, `/zdaniya-iz-metallokonstrukcij/` |
| Услуги | `/proektirovanie/`, `/izgotovlenie/`, `/montazh/`, `/dostavka/`, `/garantiya/`, `/sertifikaty/`, `/tender/` |
| Калькулятор | `/raschet-stoimosti/` |
| Портфолио | `/obekty/`, `/obekty/:id/` |
| Компания | `/o-kompanii/`, `/kontakty/` |
| Блог | `/blog/`, `/blog/:slug/` |
| Юридические | `/politika-konfidencialnosti/`, `/soglasie/`, `/polzovatelskoe-soglashenie/` |

## Запуск

```bash
# Frontend
cd frontend
yarn install
REACT_APP_BACKEND_URL=http://localhost:8000 yarn start

# Backend (нужен MongoDB)
cd backend
pip install -r requirements.txt
MONGO_URL=mongodb://localhost:27017 DB_NAME=stalkarkas uvicorn server:app --reload
```

Переменные окружения backend (`backend/.env`): `MONGO_URL`, `DB_NAME`,
`RESEND_API_KEY`, `SENDER_EMAIL`, `RECIPIENT_EMAIL`, `CORS_ORIGINS`,
`ADMIN_TOKEN` (обязателен для чтения заявок: `GET /api/leads` отвечает 403,
пока токен не задан и не передан в заголовке `X-Admin-Token`).

Переменные окружения frontend: `REACT_APP_BACKEND_URL` (адрес API).

## Что заменить перед запуском в продакшен

1. **Контакты и реквизиты** — `frontend/src/data/company.js` (телефон,
   email, адрес, ИНН/КПП/ОГРН, домен `siteUrl`).
2. **Домен** — поиском по проекту замените `stalkarkas.ru` в
   `public/robots.txt`, `public/sitemap.xml`.
3. **Яндекс.Метрика** — раскомментируйте сниппет в `public/index.html` и
   подставьте номер счётчика (`YANDEX_METRIKA_ID`, включая строку
   `window.__METRIKA_ID`) — пересборка не нужна. Сайт отправляет цели:
   `lead_open`, `lead_submit`, `phone_click`, `calc_use`, `exit_popup_shown`.
4. **Изображения** — файлы в `public/img/*.svg` — фирменные иллюстрации-
   заглушки. Замените их реальными фотографиями объектов и производства
   (пути прописаны в `frontend/src/data/company.js`).
5. **Карта** — точный адрес в iframe на странице `/kontakty/`
   (`src/pages/ContactsPage.jsx`).
6. **Юридические тексты** — в `frontend/src/data/legal.js` заполните
   плейсхолдеры ИНН/ОГРН/адреса.
7. **Контент** — портфолио (`src/data/projects.js`), отзывы
   (`src/data/shared.js`) и цены (`src/data/company.js`,
   `src/data/landings.js`) сгенерированы как реалистичные заготовки:
   замените их фактическими данными компании.
8. **Коллтрекинг / CRM / онлайн-чат** — подключите скрипты Calltouch/CoMagic,
   Битрикс24/amoCRM и JivoSite в `public/index.html`; заявки уже содержат
   UTM-метки, страницу и имя формы (`POST /api/leads`).

## Деплой на Vercel

Репозиторий уже содержит `vercel.json` — деплой работает без ручной настройки:

1. [vercel.com/new](https://vercel.com/new) → **Import** этого репозитория.
2. Ничего не меняйте в настройках (Root Directory оставьте корнем) → **Deploy**.
   Конфигурация в корневом `vercel.json` сама соберёт `frontend/` и отдаст
   сборку с правильными SPA-маршрутами (все адреса вида `/angary/` работают
   при прямом заходе).
3. Альтернатива: если укажете **Root Directory = `frontend`**, тоже сработает —
   на этот случай есть `frontend/vercel.json`.

**Формы заявок.** На Vercel хостится только фронтенд. Пока бэкенд не развёрнут,
отправка формы честно покажет ошибку «Не удалось отправить заявку». Чтобы формы
работали: разверните `backend/` на любом хостинге с Python и MongoDB (Railway,
Render, VPS), затем в Vercel → Project → Settings → Environment Variables
добавьте `REACT_APP_BACKEND_URL = https://адрес-вашего-бэкенда` и пересоберите
деплой (Redeploy).

## Аналитика и конверсия

- Все формы шлют `POST /api/leads` с UTM-метками первого захода (sessionStorage).
- Exit-intent попап (десктоп, 1 раз за сессию), sticky-панель звонка на мобильных.
- Микроразметка Schema.org: Organization, LocalBusiness, FAQPage, Product,
  BreadcrumbList, Article.
- `sitemap.xml` и `robots.txt` — в `frontend/public/`.

## Тесты

```bash
python backend_test.py http://localhost:8000   # смоук-тесты API заявок
cd frontend && yarn build                      # production-сборка
```
