# floorplan-engine-landing

Лендинг Shtroba: одна страница о продукте на украинском, русском и английском, светлая и тёмная
тема по системе. Next.js 16 (App Router, SSG), Tailwind v4 и framer-motion (тема Tapotik AI), без базы.

```bash
npm install
cp .env.example .env.local   # адрес приложения и самого сайта (необязательно)
npm run dev                  # http://localhost:3000
./scripts/check.sh           # типы, линтер, тесты, сборка
```

- Текст — `src/content/{uk,ru,en}.ts`.
- Оформление — `src/theme/globals.css` (токены темы Tapotik AI); как устроена тема — `docs/development.md`, «Темы».
- Порядок секций — `src/sections/index.ts`.

Правила работы — `CLAUDE.md`, карта модулей — `docs/modules.md`.
