#!/usr/bin/env bash
# Full gate, as CI runs it: clean install, then
# typecheck + unit tests + build + dist checks + axe/browser checks + fork test
# + backend browser tests (downloads pinned PocketBase + mailpit into .cache/bin once).
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium >/dev/null
npm run gate
