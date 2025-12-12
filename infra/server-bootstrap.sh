#!/usr/bin/env bash
set -euo pipefail

echo "[bootstrap] starting"

if command -v apt >/dev/null 2>&1; then
  echo "[bootstrap] apt-based system detected"
  sudo apt update
  sudo apt install -y curl git nginx ufw
  curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
  sudo apt install -y nodejs
else
  echo "[bootstrap] please install curl, git, nginx, firewall, Node.js LTS manually on non-apt systems"
fi

sudo npm i -g pm2

sudo mkdir -p /opt/collab
sudo chown "$USER":"$USER" /opt/collab || true

if command -v ufw >/dev/null 2>&1; then
  sudo ufw allow 80/tcp || true
  sudo ufw allow 443/tcp || true
  sudo ufw allow 3000/tcp || true
fi

sudo systemctl enable nginx || true
sudo systemctl start nginx || true

echo "[bootstrap] done"

