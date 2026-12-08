# Карта модулей

Что лежит в каком модуле. Поток данных и кто что считает — в [architecture.md](architecture.md).
Добавил или переименовал модуль, поменял, за что он отвечает, — поправь строку здесь в том же
изменении.

## `src/`

- `proxy.ts` — переадресация адреса без языка на язык браузера (`proxy`).
- `app/[lang]/layout.tsx` — корневой layout языка: `<html lang>`, шрифты, `generateMetadata`, `viewport` (цвет панели браузера).
- `app/[lang]/page.tsx` — страница: `Header`, секции из `SECTIONS`, `Footer`.
- `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` — карта сайта, robots, иконка (знак Shtroba из просмотра).
- `config/site.ts` — `BRAND`, `APP_URL`, `SITE_URL`, якоря секций `SECTION`.
- `i18n/locales.ts` — `LOCALES`, `DEFAULT_LOCALE`, `isLocale`, `negotiateLocale`.
- `content/types.ts` — тип `Content`: все строки страницы; `content/{uk,ru,en}.ts` — словари; `content/index.ts` — `getContent`.
- `theme/tokens.css` — цвета светлой и тёмной схемы и шкалы; `theme/global.css` — базовые стили тегов; `theme/fonts.ts` — Onest, IBM Plex Mono, Chakra Petch.

## Секции: `src/sections/`

- `index.ts` — `SECTIONS`: порядок секций; `types.ts` — `SectionProps`.
- `Header/` — тёмная панель: логотип, якоря, языки, «Войти»; по нижнему краю — полоска прогресса прокрутки страницы (CSS scroll-timeline, без скрипта); `Header/MobileMenu/` — меню на телефоне (клиентский).
- `Hero/` — первый экран на чертёжной сетке: флекс-строка — слева (50%) надзаголовок и короткий заголовок, справа (50%) слайдер без подложки, повёрнутый как окно Orion и выпрямляющийся при прокрутке (CSS scroll-timeline); под ними полоски прогресса на всю ширину, ниже текст со стрелкой, кнопки и факты. Слайды — чертёж, 3D, смета — сменяются сами (CSS-анимация, без скрипта; пауза при наведении, при reduced motion — первый слайд); уже 960 px заголовок над чертежом.
- `Hero/plan.ts` — геометрия квартиры для слайдов (стены, окна, точки) и `segments`.
- `Hero/PlanFigure/` — чертёж электрики квартиры в SVG со штампом.
- `Hero/ModelFigure/` — изометрическая модель той же квартиры; `model.ts` — коробки, порядок отрисовки.
- `Hero/EstimateFigure/` — пример сметы по чертежу: позиции и количества без цен.
- `Idea/` — одна точка входа: дизайн-проект → список того, что из него выходит.
- `Steps/` — четыре шага (якорь `#how`).
- `Deliverables/` — сетка того, что получает пользователь (`#deliverables`).
- `Audiences/` — «Мой ремонт» и студия (`#audiences`); карточка без `cta` — без кнопки.
- `Pricing/` — бесплатная версия (разбор инженером) и платная «скоро» (`#pricing`); без `timing`/`cta` — без срока и кнопки.
- `Principles/` — почему чертежам можно верить.
- `Faq/` — частые вопросы на `<details>` (`#faq`).
- `Cta/` — последний призыв; `Footer/` — бренд и год сборки.

## Атомы: `src/ui/`

- `Button/` — кнопка-ссылка: `primary`, `secondary`, `ghost`, размеры `md`, `lg`.
- `Icon/` — линейные иконки 24 px (`IconName`).
- `Logo/` — знак и имя Shtroba шрифтом бренда.
- `Section/` — секция с якорем, отступами и фоном; `SectionHeader/` — надзаголовок, `h2`, вводный абзац.
- `Container/` — колонка ширины страницы с полями.
