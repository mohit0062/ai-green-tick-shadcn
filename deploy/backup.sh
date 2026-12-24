#!/usr/bin/env bash
# Daily backup of the AI GreenTick database and uploads.
# Installed as /usr/local/bin/ais-backup and run by ais-backup.timer as user "ais".
#
# Makes in $BACKUP_DIR (default /var/lib/ais/backups-daily):
#   app-YYYYmmdd-HHMMSS.db.gz        consistent copy of the database (sqlite3 online backup, safe while the site runs)
#   uploads-YYYYmmdd-HHMMSS.tar.gz   all uploaded pictures
# and deletes files older than $KEEP_DAYS (default 14).
#
# Why not /var/lib/ais/backups: the admin's own "Backups" page uses that folder in its own format.
# Keeping ours apart means neither tool touches the other's files.
#
# Settings for testing: DATA_DIR, BACKUP_DIR, KEEP_DAYS.
set -euo pipefail
umask 077

DATA_DIR="${DATA_DIR:-/var/lib/ais}"
BACKUP_DIR="${BACKUP_DIR:-${DATA_DIR}/backups-daily}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M%S)"

DB="${DATA_DIR}/app.db"
if [ ! -f "${DB}" ]; then
  echo "No database at ${DB}. Nothing to back up." >&2
  exit 1
fi
mkdir -p "${BACKUP_DIR}"
chmod 700 "${BACKUP_DIR}"

# 1. Database. ".backup" copies page by page and is safe with WAL while the site is running.
TMP_DB="${BACKUP_DIR}/.tmp-app-${STAMP}.db"
trap 'rm -f "${TMP_DB}" "${TMP_DB}-wal" "${TMP_DB}-shm"' EXIT
sqlite3 "${DB}" ".timeout 10000" ".backup '${TMP_DB}'"
# The copy inherits WAL mode. Switch it to a plain single file so the .gz is complete on its own.
sqlite3 "${TMP_DB}" 'PRAGMA journal_mode=DELETE;' >/dev/null
CHECK="$(sqlite3 "${TMP_DB}" 'PRAGMA integrity_check;')"
if [ "${CHECK}" != "ok" ]; then
  echo "Backup copy failed the integrity check: ${CHECK}" >&2
  exit 1
fi
gzip -c "${TMP_DB}" > "${BACKUP_DIR}/app-${STAMP}.db.gz"
rm -f "${TMP_DB}" "${TMP_DB}-wal" "${TMP_DB}-shm"

# 2. Uploads (skipped when there are none yet).
if [ -d "${DATA_DIR}/uploads" ]; then
  tar -czf "${BACKUP_DIR}/uploads-${STAMP}.tar.gz" -C "${DATA_DIR}" uploads
fi

# 3. Delete old backups.
find "${BACKUP_DIR}" -maxdepth 1 -type f \( -name 'app-*.db.gz' -o -name 'uploads-*.tar.gz' \) -mtime "+${KEEP_DAYS}" -delete

# 4. TODO (owner decision): copy off the server. A backup on the same disk does not survive a lost VM.
#    Options: rclone to Oracle Object Storage (20 GB free), Google Drive or S3; or rsync to another machine.
#    Add the command here, for example:
#      rclone copy "${BACKUP_DIR}" remote:ais-backups --max-age 2d
#    See docs/DEPLOY.md, section "Backups".

echo "Backup done: ${BACKUP_DIR}/app-${STAMP}.db.gz"
