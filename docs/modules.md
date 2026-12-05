# Карта модулей

Что лежит в каком модуле. Поток данных и кто что считает — в [architecture.md](architecture.md).
Добавил или переименовал модуль, поменял, за что он отвечает, — поправь строку здесь в том же
изменении.

## `src/`

- `proxy.ts` — переадресация адреса без языка на язык браузера (`proxy`).
- `app/[lang]/layout.tsx` — корневой layout языка: `<html lang>`, шрифты, тема, `generateMetadata`, `viewport` (цвет панели браузера), `<noscript>` для анимированных блоков.
- `app/[lang]/page.tsx` — страница: `Header`, секции из `SECTIONS`, `Footer`.
- `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` — карта сайта, robots, иконка (знак Shtroba из просмотра).
- `config/site.ts` — `BRAND`, `APP_URL`, `SITE_URL`, якоря секций `SECTION`.
- `i18n/locales.ts` — `LOCALES`, `DEFAULT_LOCALE`, `isLocale`, `negotiateLocale`.
- `content/types.ts` — тип `Content`: все строки страницы, `IconKey` — имена иконок в словарях; `content/{uk,ru,en}.ts` — словари; `content/index.ts` — `getContent`.
- `theme/globals.css` — Tailwind v4, токены светлой и тёмной схемы темы Tapotik AI, вариант `dark:`, базовые стили и утилиты (`glass`, `text-gradient`, `bg-grid`…); `theme/fonts.ts` — Inter, Manrope, JetBrains Mono, Chakra Petch.

## Секции: `src/sections/`

- `index.ts` — `SECTIONS`: порядок секций; `types.ts` — `SectionProps`.
- `Header/` — фиксированная стеклянная шапка: логотип, якоря, языки, «Войти»; на телефоне — меню под шапкой (клиентский).
- `Hero/` — первый экран как у Orion: аврора и сетка, бейдж, заголовок в градиенте и подзаголовок, текст, две кнопки, три факта; при прокрутке текст уходит, окно выпрямляется из 3D-наклона (клиентский).
- `Hero/HeroPanel/` — окно рядом с текстом: плитки того, что входит в комплект (без цифр), и строка «ИИ читает · инженер проверяет».
- `Idea/` — одна точка входа: карточка дизайн-проекта → стрелка → список того, что из него выходит.
- `Steps/` — четыре шага (якорь `#how`); `Steps/StepCard/` — карточка, которая липнет под шапкой и отступает под следующей (клиентский).
- `Deliverables/` — сетка карточек со светом: что получает пользователь (`#deliverables`).
- `Audiences/` — «Мой ремонт» и студия (`#audiences`); карточка без `cta` — без кнопки и без подсветки.
- `Pricing/` — бесплатная версия (разбор инженером) и платная «скоро» (`#pricing`); без `timing`/`cta` — без срока и кнопки.
- `Principles/` — почему чертежам можно верить: четыре пронумерованные карточки.
- `Faq/` — частые вопросы на `<details name="faq">` (`#faq`).
- `Cta/` — последний призыв на авроре; `Footer/` — бренд, якоря, большое имя бренда, год сборки.

## Атомы: `src/ui/`

- `Button/` — кнопка-ссылка: `gradient`, `glass`, `outline`, `ghost`; размеры `md`, `lg`, `xl`; `arrow` — стрелка с движением.
- `Badge/` — пилюля-метка: `glow`, `muted`, `outline`.
- `Logo/` — знак Shtroba на градиентной плитке и имя шрифтом бренда.
- `Section/` — секция с якорем, `aria-labelledby`, отступами и колонкой `container-wide`; `SectionHeading/` — надзаголовок с линиями, `h2` по словам, вводный абзац (`center`, `left`, `split`).
- `Aurora/` — `Aurora` (цветные пятна) и `Grid` (сетка) для фона.
- `Reveal/` — `Reveal`, `RevealStagger`, `StaggerItem`: появление при прокрутке; `TextReveal/` — заголовок по словам; `SpotlightCard/` — карточка со светом за курсором (клиентские).
- `cn.ts` — склейка классов (`clsx` + `tailwind-merge`); `icons.ts` — `ICONS`: `IconKey` → иконка lucide.
