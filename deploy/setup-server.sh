#!/usr/bin/env bash
# One-time server setup for AI GreenTick (site + admin) on an Ubuntu 22.04/24.04 VM.
# Tested target: Oracle Cloud Always Free, ARM Ampere A1 (also works on x86_64).
#
# Run ON THE VM as a normal user that has sudo (for example `ubuntu`):
#   sudo bash setup-server.sh
# It is safe to run again: every step checks first.
#
# Optional settings (environment variables):
#   NODE_VERSION  Node release to install. Default below. Needs Node 24 or newer (node:sqlite).
#   SSH_PORT      SSH port to keep open in the firewall. Default 22.
set -euo pipefail

NODE_VERSION="${NODE_VERSION:-24.11.1}"
SSH_PORT="${SSH_PORT:-22}"
APP_USER="ais"
APP_DIR="/srv/ais"
DATA_DIR="/var/lib/ais"
ENV_DIR="/etc/ais"

log() { printf '\n==> %s\n' "$*"; }

if [ "$(id -u)" -ne 0 ]; then
  echo "Run this with sudo: sudo bash $0" >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

log "1/9 System update and base packages"
apt-get update -y
apt-get upgrade -y
apt-get install -y curl ca-certificates gnupg xz-utils rsync sqlite3 git ufw fail2ban \
  unattended-upgrades apt-transport-https debian-keyring debian-archive-keyring iptables-persistent

log "2/9 Node ${NODE_VERSION} (official tarball, checksum checked)"
case "$(uname -m)" in
  aarch64 | arm64) NODE_ARCH="arm64" ;;
  x86_64 | amd64) NODE_ARCH="x64" ;;
  *) echo "Unsupported CPU: $(uname -m)" >&2; exit 1 ;;
esac
NODE_DIR="/opt/node-v${NODE_VERSION}-linux-${NODE_ARCH}"
if [ ! -x "${NODE_DIR}/bin/node" ]; then
  TMP="$(mktemp -d)"
  TARBALL="node-v${NODE_VERSION}-linux-${NODE_ARCH}.tar.xz"
  curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/${TARBALL}" -o "${TMP}/${TARBALL}"
  curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/SHASUMS256.txt" -o "${TMP}/SHASUMS256.txt"
  (cd "${TMP}" && grep " ${TARBALL}\$" SHASUMS256.txt | sha256sum -c -)
  tar -xJf "${TMP}/${TARBALL}" -C /opt
  rm -f "${TMP}/${TARBALL}" "${TMP}/SHASUMS256.txt"
  rmdir "${TMP}"
fi
ln -sfn "${NODE_DIR}/bin/node" /usr/local/bin/node
ln -sfn "${NODE_DIR}/bin/npm" /usr/local/bin/npm
ln -sfn "${NODE_DIR}/bin/npx" /usr/local/bin/npx
node --version

log "3/9 App user, folders"
if ! id "${APP_USER}" >/dev/null 2>&1; then
  adduser --system --group --home "/home/${APP_USER}" --shell /bin/bash "${APP_USER}"
fi
mkdir -p "${APP_DIR}" "${DATA_DIR}" "${DATA_DIR}/backups-daily" "${ENV_DIR}"
chown "${APP_USER}:${APP_USER}" "${APP_DIR}"
chown -R "${APP_USER}:${APP_USER}" "${DATA_DIR}"
chmod 700 "${DATA_DIR}"
chown root:root "${ENV_DIR}"
chmod 755 "${ENV_DIR}"
if [ ! -e "${ENV_DIR}/env" ]; then
  : > "${ENV_DIR}/env"
fi
chown root:root "${ENV_DIR}/env"
chmod 600 "${ENV_DIR}/env"

log "4/9 Firewall: ssh, 80, 443"
# Oracle Ubuntu images ship iptables rules that block 80/443. Insert accept rules once, then save them.
for p in "${SSH_PORT}" 80 443; do
  if ! iptables -C INPUT -p tcp --dport "${p}" -j ACCEPT 2>/dev/null; then
    iptables -I INPUT 1 -p tcp --dport "${p}" -j ACCEPT
  fi
done
netfilter-persistent save
# ufw on top. Allow ssh BEFORE enabling, or you lock yourself out.
ufw allow "${SSH_PORT}/tcp"
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
echo "NOTE: Oracle also has its own firewall (VCN security list). Open 80 and 443 there too. See docs/DEPLOY.md."

log "5/9 Caddy (automatic HTTPS)"
if ! command -v caddy >/dev/null 2>&1; then
  curl -fsSL 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -fsSL 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' -o /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y
  apt-get install -y caddy
fi
systemctl enable caddy

log "6/9 Unattended security upgrades"
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
EOF
systemctl enable --now unattended-upgrades

log "7/9 fail2ban for ssh"
cat > /etc/fail2ban/jail.d/ais-sshd.local <<EOF
[sshd]
enabled = true
port = ${SSH_PORT}
maxretry = 5
findtime = 10m
bantime = 1h
EOF
systemctl enable fail2ban
systemctl restart fail2ban

log "8/9 Swap (builds need memory; skipped when the VM already has swap)"
if [ "$(swapon --show --noheadings | wc -l)" -eq 0 ] && [ ! -e /swapfile ]; then
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  grep -q '^/swapfile ' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

log "9/9 Done"
cat <<EOF

Server is ready. Next steps (details in docs/DEPLOY.md):
  1. Put your settings in ${ENV_DIR}/env (copy deploy/env.example, fill it, keep mode 600).
  2. Put your Caddyfile in /etc/caddy/Caddyfile (from Caddyfile.example, change the domain) and run: sudo systemctl reload caddy
  3. From your Mac run: bash deploy/deploy.sh <ssh-alias>   (it installs the service and backup timer too).
EOF
