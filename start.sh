#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
PROJECT_DIR="$(pwd -P)"
PORT="${PORT:-3000}"
: "${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR is required}"
export PORT
preview_url="${APP_URL:-}"
if [[ -z "$preview_url" && -f "$OPENCODE_WEB_DIR/app-url" ]]; then
  preview_url="$(/usr/bin/time -p cat "$OPENCODE_WEB_DIR/app-url")"
fi
if [[ -n "$preview_url" ]]; then
  PREVIEW_ALLOWED_HOST="$(/usr/bin/time -p node --input-type=module -e 'console.log(new URL(process.argv[1]).hostname)' "$preview_url")"
  export PREVIEW_ALLOWED_HOST
fi

/usr/bin/time -p npm ci --no-audit --no-fund
/usr/bin/time -p npm run build
/usr/bin/time -p mkdir -p "$OPENCODE_WEB_DIR"
/usr/bin/time -p node --input-type=module -e 'import { writeFileSync } from "node:fs"; import { resolve } from "node:path"; writeFileSync(process.env.OPENCODE_WEB_DIR + "/deployment-output.json", JSON.stringify({ project: resolve(process.cwd()), directory: resolve(process.cwd(), "dist") }))'
/usr/bin/time -p node "$PROJECT_DIR/node_modules/vite/bin/vite.js" preview --host 0.0.0.0 --port "$PORT" --strictPort --outDir "$PROJECT_DIR/dist"
