# floorplan-engine-landing

The Shtroba landing page: a single page about the product in Ukrainian, Russian and English,
with a light and a dark theme that follow the system setting. Next.js 16 (App Router, SSG),
CSS modules, no database.

```bash
npm install
cp .env.example .env.local   # app and site URLs (optional)
npm run dev                  # http://localhost:3000
./scripts/check.sh           # types, linter, tests, build
```

- Copy: `src/content/{uk,ru,en}.ts`.
- Styling: `src/theme/tokens.css`; how to plug in a purchased theme: `docs/development.md`,
  section "Темы".
- Section order: `src/sections/index.ts`.

Working rules: `.claude/CLAUDE.md`. Module map: `docs/modules.md`.
