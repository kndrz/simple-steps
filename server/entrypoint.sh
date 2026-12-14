#!/bin/sh
# Starts PocketBase for Simple Steps. The same script runs in the container and in the
# browser tests (scripts/sync-e2e.mjs), so paths can be changed with PB_* variables.
set -eu
: "${SITE_ORIGIN:?Set SITE_ORIGIN to your website address, e.g. https://example.org (CORS allows only it)}"
PB_HOME="${PB_HOME:-/pb}"
PB_BIN="${PB_BIN:-$PB_HOME/pocketbase}"
PB_DATA="${PB_DATA:-$PB_HOME/pb_data}"
PB_HTTP="${PB_HTTP:-0.0.0.0:8090}"
export SS_GENERATED_DIR="${SS_GENERATED_DIR:-$PB_HOME/generated}"

if [ ! -f "$SS_GENERATED_DIR/site.json" ]; then
  echo "entrypoint: $SS_GENERATED_DIR/site.json missing. Run 'npm run build:server' and rebuild." >&2
  exit 1
fi

set -- --dir="$PB_DATA" --hooksDir="$PB_HOME/pb_hooks" --migrationsDir="$PB_HOME/pb_migrations" "$@"

# No admin account from the environment (a password there shows up in `ps` and stays in the
# environment). Without one, PocketBase prints a one-time setup link in the container log:
# open it through the SSH tunnel (docs/FORKING.md, "Admin dashboard").

# Encrypt the settings in data.db (they hold the SMTP password, so backups would too).
if [ -n "${PB_ENCRYPTION_KEY:-}" ]; then
  if [ "${#PB_ENCRYPTION_KEY}" -ne 32 ]; then
    echo "entrypoint: PB_ENCRYPTION_KEY must be exactly 32 characters (openssl rand -hex 16)." >&2
    exit 1
  fi
  set -- --encryptionEnv=PB_ENCRYPTION_KEY "$@"
else
  echo "entrypoint: PB_ENCRYPTION_KEY not set, settings (SMTP password) are stored unencrypted." >&2
fi

exec "$PB_BIN" serve --http="$PB_HTTP" --origins="$SITE_ORIGIN" --dev=false --automigrate=false "$@"
