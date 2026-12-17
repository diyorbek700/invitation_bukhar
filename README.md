# FlexSoft · приглашение на деловой завтрак

Одностраничное приглашение для руководителей МФО и ломбардов.
Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion, деплой на Vercel.

## Запуск

```bash
npm install
cp .env.example .env.local   # заполните, если нужна отправка в Telegram
npm run dev                  # http://localhost:3000
```

Без `TELEGRAM_*`-переменных в режиме разработки заявки не отправляются, а печатаются в консоль сервера, так что форму можно проверять сразу.

Персональные ссылки без экрана выбора:

- `https://<домен>/?type=mfo` — для МФО
- `https://<домен>/?type=lombard` — для ломбардов

Выбор запоминается в `localStorage` и уходит вместе с заявкой. Сменить его можно переключателем «МФО / Ломбард» в шапке.

## Как поменять тексты

Все тексты, даты, адрес, телефоны, ссылки и программа лежат в [`content/event.ts`](content/event.ts). Вёрстку трогать не нужно.

- **Дата и время**: `event.startsAt` / `event.endsAt` в формате `2026-12-07T09:00:00+05:00`. От них считаются обратный отсчёт, файл `.ics` и ссылка Google Calendar. Подписи на странице (`dateLabel`, `weekday`, `startTime`, …) задаются отдельно, рядом.
- **Место**: `event.venue`, включая ссылки на Яндекс Карты и Google Maps.
- **Контакты**: `event.contacts`. Ссылку Telegram лучше заменить на `https://t.me/<username>`, если у менеджера есть публичный ник.
- **Программа**: массив `program`. Пункты можно добавлять и удалять, поля `speaker` и `role` необязательны.
- **Цифры**: `copy.stats`. `value` анимируется счётчиком, `suffix` выводится после числа.
- **Тексты для МФО и ломбардов**: любой текст можно задать как `{ mfo: '…', lombard: '…' }`, и страница покажет нужный вариант.
- **Индексация**: `event.indexable: false` скроет страницу от поисковиков. Превью в Telegram работает в обоих случаях.

**Логотип**: замените `public/logo.svg` на настоящий логотип (светлый вариант для тёмного фона). Сейчас там текстовый плейсхолдер. Иконка вкладки: `app/icon.svg`.

## Настройка Telegram-бота

1. Создайте бота у [@BotFather](https://t.me/BotFather) командой `/newbot` и скопируйте токен.
2. Добавьте бота в группу, куда должны приходить заявки, и отправьте туда любое сообщение. Для личного чата просто напишите боту `/start`.
3. Узнайте `chat_id`: откройте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найдите `"chat":{"id":…}`. У групп он начинается с `-100`.
4. Пропишите переменные в `.env.local` (локально) или в настройках проекта на Vercel:

```
TELEGRAM_BOT_TOKEN=1234567890:AA...
TELEGRAM_CHAT_ID=-100...
```

В сообщение входят имя, организация, должность, телефон, тип (МФО/Ломбард), ответ и время заявки.

**Защита от спама** ([`app/api/rsvp/route.ts`](app/api/rsvp/route.ts)): скрытое поле-ловушка (honeypot), отсечение слишком быстрых отправок (меньше 2 секунд) и лимит 5 заявок за 10 минут с одного IP. Лимит хранится в памяти функции, поэтому на Vercel это мягкая защита. Если понадобится строгая, подключите Upstash Redis или Vercel KV.

## Деплой на Vercel

1. Залейте проект в GitHub.
2. На [vercel.com/new](https://vercel.com/new) импортируйте репозиторий. Фреймворк определится сам.
3. В **Settings → Environment Variables** добавьте `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`. Если домен отличается от `flexsoft-invite.vercel.app`, добавьте `NEXT_PUBLIC_SITE_URL=https://ваш-домен` (нужен для абсолютной ссылки на OG-картинку).
4. Нажмите **Deploy**. Отправьте себе ссылку в Telegram и проверьте превью и заявку.

Telegram кэширует превью ссылок. Если поменяли OG-картинку, обновите превью через [@WebpageBot](https://t.me/WebpageBot).

## Структура

```
content/event.ts          все тексты и данные
app/page.tsx              порядок секций
app/layout.tsx            шрифты, мета-теги, скрипт персонализации
app/opengraph-image.tsx   OG-картинка (next/og), шрифты в assets/og
app/event.ics/route.ts    файл для «Добавить в календарь»
app/api/rsvp/route.ts     отправка заявки в Telegram
components/               секции страницы
```

Персонализация без мигания: скрипт в `<head>` до первой отрисовки читает `?type=` или `localStorage` и ставит `html[data-audience]`. В разметке есть оба варианта текста, лишний скрывает CSS.

## Если `npm run dev` падает на Windows с ошибкой SWC

Если политика Windows (Smart App Control / Application Control) блокирует нативный компилятор `@next/swc-win32-x64-msvc`, используйте WASM-версию (она уже есть в devDependencies):

```bash
# PowerShell
$env:NEXT_TEST_WASM_DIR = "$PWD\node_modules\@next\swc-wasm-nodejs"
npx next dev --webpack
```

На Vercel и macOS/Linux ничего такого не нужно.
