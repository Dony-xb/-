#!/usr/bin/env bash
set -euo pipefail

REPO_URL=${1:-}
BRANCH=${2:-main}
APP_DIR=/opt/collab

if [[ -z "$REPO_URL" ]]; then
  echo "Usage: $0 <repo_url> [branch]" >&2
  exit 1
fi

echo "[deploy] cloning/updating repo"
mkdir -p "$APP_DIR"
if [[ -d "$APP_DIR/.git" ]]; then
  git -C "$APP_DIR" fetch --all
  git -C "$APP_DIR" checkout "$BRANCH"
  git -C "$APP_DIR" reset --hard "origin/$BRANCH"
else
  git clone -b "$BRANCH" "$REPO_URL" "$APP_DIR"
fi

echo "[deploy] server build & start"
cd "$APP_DIR/server"
if [[ ! -f .env ]]; then
  cp .env.example .env
  echo "[deploy] please edit $APP_DIR/server/.env with real secrets and DB config"
fi
npm ci
npm run build
pm2 start "$APP_DIR/infra/pm2.config.json"
pm2 save

echo "[deploy] nginx config"
if [[ -f "$APP_DIR/infra/nginx.conf.example" ]]; then
  sudo cp "$APP_DIR/infra/nginx.conf.example" /etc/nginx/sites-available/collab.conf
  sudo ln -sf /etc/nginx/sites-available/collab.conf /etc/nginx/sites-enabled/collab.conf
  sudo nginx -t
  sudo systemctl reload nginx
fi

echo "[deploy] done"

