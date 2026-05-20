# Гаражка F1 — лендинг автосервиса

Рабочий сайт: https://rombensonn.github.io/garazhka-f1/

Одностраничный сайт на Next.js App Router с формой заявки, API-обработчиком, JSON-хранилищем, Telegram-уведомлениями, опциональной email-отправкой, SEO-разметкой и GSAP-анимациями.

## 1. Установка зависимостей

```bash
npm install
```

## 2. Запуск проекта

```bash
npm run dev
```

По умолчанию сайт откроется на `http://localhost:3000`.

Для production-сборки:

```bash
npm run build
npm run start
```

## 3. Настройка `.env`

Создайте файл `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

Переменные:

```env
NEXT_PUBLIC_SITE_URL=https://garazhka-f1.ru
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
LEADS_STORAGE=json
```

`NEXT_PUBLIC_SITE_URL` нужен для canonical, OpenGraph и JSON-LD. Перед публикацией замените домен на реальный.

## 4. Как подключить Telegram-уведомления

1. Создайте бота через `@BotFather`.
2. Скопируйте токен в `TELEGRAM_BOT_TOKEN`.
3. Узнайте `chat_id` личного чата или группы.
4. Укажите его в `TELEGRAM_CHAT_ID`.
5. Отправьте тестовую заявку через форму.

Если Telegram не настроен, заявка всё равно сохраняется в `data/leads.json`, а в логах будет предупреждение.

## 5. Как заменить JSON-хранилище на базу данных

Сейчас сохранение инкапсулировано в `lib/leads.ts`. Для PostgreSQL или SQLite:

1. Создайте таблицу `leads` с полями `id`, `createdAt`, `name`, `phone`, `car`, `problem`, `preferredTime`, `source`, `consent`.
2. Добавьте новый адаптер рядом с `saveJsonLead`.
3. В `saveLead` переключайте реализацию по `LEADS_STORAGE`.
4. Оставьте валидацию в `lib/validation.ts` без изменений.

Для Vercel serverless JSON-файл не подходит как постоянное хранилище. На VPS или локальном Node-сервере он работает как простой стартовый вариант.

## 6. Как проверить форму заявки

1. Запустите проект: `npm run dev`.
2. Откройте `http://localhost:3000`.
3. Заполните форму в блоке «Запишитесь на осмотр».
4. Проверьте, что появился файл `data/leads.json`.
5. Проверьте, что в Telegram пришло уведомление, если переменные бота заполнены.
6. Проверьте валидацию: имя от 2 символов, телефон обязателен, проблема от 10 символов, чекбокс согласия обязателен.

API endpoint: `POST /api/lead`.

## 7. Что проверить перед публикацией

TODO:

- Перед публикацией вручную проверить актуальность адреса и режима работы;
- проверить, какие номера являются основными;
- заменить placeholder-страницы политики и согласия на реальные юридические документы;
- заменить `NEXT_PUBLIC_SITE_URL` на фактический домен;
- проверить Telegram-бота и права доступа к чату;
- при деплое на Vercel заменить JSON-хранилище на постоянную базу данных.

## Технологии

- Next.js 16, TypeScript, App Router
- Tailwind CSS
- GSAP + ScrollTrigger
- React Hook Form + Zod
- Route Handler `/api/lead`
- Telegram Bot API
- Nodemailer для SMTP-отправки
