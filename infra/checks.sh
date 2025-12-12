#!/usr/bin/env bash
set -euo pipefail

API_BASE=${API_BASE:-http://localhost:3000}
DB_HOST=${DB_HOST:-}
DB_PORT=${DB_PORT:-8000}
DB_USER=${DB_USER:-}
DB_PASS=${DB_PASS:-}
DB_NAME=${DB_NAME:-collab_app}

echo "[checks] API health"
curl -sS "$API_BASE/api/health" || true

if command -v psql >/dev/null 2>&1; then
  echo "[checks] DB connectivity"
  if [[ -n "$DB_HOST" && -n "$DB_USER" && -n "$DB_PASS" ]]; then
    PGPASSWORD="$DB_PASS" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "SELECT 1;" || true
  else
    echo "[checks] set DB_HOST/DB_PORT/DB_USER/DB_PASS/DB_NAME to test DB"
  fi
else
  echo "[checks] install postgresql-client to test DB via psql"
fi

echo "[checks] done"

