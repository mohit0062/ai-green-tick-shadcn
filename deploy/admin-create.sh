#!/usr/bin/env bash
# Create the first super admin (or another user) on the server. Run ON THE VM:
#   sudo bash /srv/ais/deploy/admin-create.sh
#   sudo bash /srv/ais/deploy/admin-create.sh --random --email you@example.com
# Same as "npm run admin:create", but with the server settings loaded and as the ais user.
# With --random the password is written to /var/lib/ais/admin-initial-password.txt (not printed).
# Read it once, then delete it:  sudo cat /var/lib/ais/admin-initial-password.txt ; sudo rm /var/lib/ais/admin-initial-password.txt
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Run with sudo." >&2; exit 1; }
set -a
. /etc/ais/env
set +a
export HOME=/home/ais ADMIN_DATA_DIR=/var/lib/ais
exec runuser -u ais -- bash -c 'cd /srv/ais && npm run admin:create -- "$@"' _ "$@"
