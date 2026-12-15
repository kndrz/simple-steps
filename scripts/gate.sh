#!/usr/bin/env bash
# Full gate on the bare machine from a clean install (CI and the reference run it in the container
# instead: scripts/in-container.sh npm run gate). Clean install, then
# typecheck + unit tests + build + dist checks + axe/browser checks + steps per device + fork test
# + backend browser tests (downloads pinned PocketBase + mailpit into .cache/bin once).
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium >/dev/null
npm run gate
