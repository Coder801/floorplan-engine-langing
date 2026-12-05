#!/usr/bin/env bash
# Все проверки проекта, в одном месте. Их запускают скилл verify, scripts/flow.py ship и CI.
# Новая проверка добавляется сюда, а не в агентов и не в документацию.
set -euo pipefail
cd "$(dirname "$0")/.."

run() {
  echo "check: $*"
  "$@"
}

run npm run check   # типы (tsc) и eslint без предупреждений
run npm test        # vitest: языки, словари, токены темы
run npm run build   # next build: все языки рендерятся на сервере
