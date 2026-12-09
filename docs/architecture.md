# Как устроен лендинг Shtroba

Карта: как собирается страница, откуда текст, как выбираются язык и тема. Что в каком файле —
в [modules.md](modules.md). Поменял, где что считается, — поправь и этот файл.

## Поток данных

```mermaid
flowchart LR
    req["запрос /"] --> proxy["src/proxy.ts<br/>Accept-Language"] -->|307| page["/uk · /ru · /en<br/>готовый HTML"]
    dict["src/content/&lt;язык&gt;.ts"] --> build["next build<br/>[lang]/page.tsx × SECTIONS"] --> page
    tokens["src/theme/tokens.css"] --> page
```

Текст — константы в словарях, разметка — секции, оформление — токены. Ни базы, ни API, ни
запросов при показе страницы: HTML всех языков готов после `next build`.

## Слои

| Слой | Что | Может импортировать |
| --- | --- | --- |
| `app/` | маршруты, метаданные, sitemap | всё |
| `sections/` | секции страницы | `ui`, `content`, `config`, `i18n` |
| `ui/` | атомы оформления | `config` |
| `content/` | словари и тип `Content` | `i18n`, тип `IconName` |
| `theme/`, `i18n/`, `config/` | токены и шрифты; языки; бренд и адреса | — |

## Кто что считает

- **Язык.** Адрес без языка — `proxy()` в `src/proxy.ts`: `negotiateLocale` выбирает из
  `Accept-Language` по весу (`uk-UA` → `uk`), нет совпадения — `uk`. Адрес с языком — статическая
  страница, `generateStaticParams` в `[lang]/layout.tsx`; другие значения — 404 (`dynamicParams = false`).
- **Текст.** `getContent(locale)` — словарь языка; бренд — `BRAND`, не из словаря.
- **Тема.** Только CSS: `prefers-color-scheme` и `data-theme` на `<html>` (`tokens.css`).
  Скрипта нет, поэтому нет и мигания при загрузке.
- **SEO.** `generateMetadata`: title, description, canonical и `hreflang` на три языка;
  `sitemap.ts`, `robots.ts` — от `NEXT_PUBLIC_SITE_URL`.
- **Клиентский JS.** Только `MobileMenu`: закрыть меню после выбора пункта. Остальное — серверные
  компоненты; меню и FAQ работают на `<details>` и без скрипта.

## Чего ещё нет

- Переключателя темы на странице (CSS к нему готов: `data-theme`).
- Купленной темы: порядок подключения — `docs/development.md`, «Темы».
- Цен и оплаты: бесплатная версия и платная «позже» (правило — `.claude/CLAUDE.md`).
- Листа ожидания для студий и платной версии: у карточек с `cta: null` кнопки нет.
- Форм, заявок и аналитики: кнопки ведут в приложение (`NEXT_PUBLIC_APP_URL`).
- Скриншотов настоящего просмотра: в первом экране — нарисованный кодом чертёж.
