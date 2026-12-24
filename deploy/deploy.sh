#!/usr/bin/env bash
# Deploy the site + admin to the server. Run from the owner's Mac, from anywhere inside the project:
#
#   bash deploy/deploy.sh <ssh-host-alias> [public-url]
#
# <ssh-host-alias>  a Host name from ~/.ssh/config (example: ais-prod). The login user needs sudo without a password
#                   (the default "ubuntu" user on Oracle images has it). This script never stores or reads SSH keys.
# [public-url]      optional, example https://example.com. If given, it is checked from your Mac at the end.
#
# What it does:
#   1. rsync the project to /srv/ais on the server (skips data/, .env*, node_modules, .next, .git).
#   2. On the server: install the service files, run "npm ci" and "next build", restart the service.
#   3. Check that the site answers.
#
# Why the build happens on the server and not on the Mac:
#   - The Mac is arm64 macOS and the VM is Linux. Packages with native parts (and node:sqlite behaviour)
#     are then built for the right system, and the Mac's .next folder never ships by mistake.
#   - The VM (2 OCPU / 12 GB) is big enough, and a build takes a few minutes.
#   Cost: the old site keeps running during the build and may show errors for a moment while files change.
set -euo pipefail

HOST="${1:-}"
PUBLIC_URL="${2:-}"
if [ -z "${HOST}" ]; then
  echo "Usage: bash deploy/deploy.sh <ssh-host-alias> [public-url]" >&2
  exit 1
fi
case "${HOST}" in
  -*) echo "Host alias cannot start with '-'" >&2; exit 1 ;;
esac

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT}"
if [ ! -f package.json ] || [ ! -d deploy ]; then
  echo "Run this from the project folder (package.json and deploy/ not found in ${ROOT})." >&2
  exit 1
fi

echo "==> Checking the server login"
ssh -o BatchMode=yes -o ConnectTimeout=15 "${HOST}" 'sudo -n true && test -d /srv/ais && test -f /etc/ais/env' \
  || { echo "Cannot log in, or setup-server.sh was not run, or /etc/ais/env is missing." >&2; exit 1; }

echo "==> Uploading files"
rsync -az --delete \
  --rsync-path="sudo -u ais rsync" \
  --exclude='/data/' --exclude='.env*' --exclude='node_modules/' --exclude='.next*/' \
  --exclude='.git/' --exclude='.DS_Store' --exclude='*.db' --exclude='*.db-*' \
  --exclude='/qa-reports/' --exclude='tsconfig.tsbuildinfo' \
  ./ "${HOST}:/srv/ais/"

echo "==> Building and restarting on the server"
ssh "${HOST}" 'sudo bash -s' <<'REMOTE'
set -euo pipefail

if ! grep -Eq '^ADMIN_SECRET=.{32,}$' /etc/ais/env || grep -q 'PASTE_GENERATED_SECRET_HERE' /etc/ais/env; then
  echo "ADMIN_SECRET in /etc/ais/env is missing, too short, or still the placeholder." >&2
  exit 1
fi

# Service files (the backup timer is enabled here too; harmless if already on).
install -m 644 /srv/ais/deploy/ais.service /etc/systemd/system/ais.service
install -m 644 /srv/ais/deploy/ais-backup.service /etc/systemd/system/ais-backup.service
install -m 644 /srv/ais/deploy/ais-backup.timer /etc/systemd/system/ais-backup.timer
install -m 755 /srv/ais/deploy/backup.sh /usr/local/bin/ais-backup
systemctl daemon-reload

# Build as the ais user with the same settings the service uses.
# NODE_ENV is NOT set here: "npm ci" must install the build tools (devDependencies).
set -a
. /etc/ais/env
set +a
export HOME=/home/ais ADMIN_DATA_DIR=/var/lib/ais NEXT_TELEMETRY_DISABLED=1
unset NODE_ENV
runuser -u ais -- bash -c 'cd /srv/ais && npm ci --include=dev --no-audit --no-fund && npx next build'

systemctl enable ais ais-backup.timer
systemctl restart ais
systemctl start ais-backup.timer

# Wait up to 60 seconds for the app.
for i in $(seq 1 30); do
  code="$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || true)"
  if [ "${code}" = "200" ]; then
    echo "App answers on localhost: HTTP ${code}"
    exit 0
  fi
  sleep 2
done
echo "App did not answer with 200 (last code: ${code}). Look at: sudo journalctl -u ais -n 50" >&2
exit 1
REMOTE

if [ -n "${PUBLIC_URL}" ]; then
  echo "==> Checking ${PUBLIC_URL}"
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "${PUBLIC_URL}/" || true)"
  echo "Public site: HTTP ${code}"
  [ "${code}" = "200" ] || { echo "Public check failed. Check DNS, Caddy and the Oracle firewall (docs/DEPLOY.md)." >&2; exit 1; }
fi
echo "==> Deploy finished"
