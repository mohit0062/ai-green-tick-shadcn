#!/usr/bin/env bash
# Go back to the previous image. Run ON THE SERVER, from the project folder:
#
#   bash deploy/docker-rollback.sh          # back to the tag in .docker-release/previous
#   bash deploy/docker-rollback.sh v12      # back to a tag you name (must still exist: docker images ais-app)
#
# It does not build. It starts the older images that docker-deploy.sh kept.
# It does NOT undo database migrations. If the newer version changed the database layout and the older code
# cannot work with it, restore the dump from backups-docker/ (see docs/DEPLOYMENT.md, "Rollback").
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT}"

ENV_FILE=".env.production"
STATE=".docker-release"
DC=(docker compose --env-file "${ENV_FILE}")

[ -f "${ENV_FILE}" ] || { echo "${ENV_FILE} not found." >&2; exit 1; }

CURRENT="$(cat "${STATE}/current" 2>/dev/null || true)"
TARGET="${1:-$(cat "${STATE}/previous" 2>/dev/null || true)}"
[ -n "${TARGET}" ] || { echo "No previous tag is known. Name one: bash deploy/docker-rollback.sh <tag>" >&2; exit 1; }
case "${TARGET}" in
  *[!A-Za-z0-9._-]* | -*) echo "Bad tag." >&2; exit 1 ;;
esac
for img in ais-app ais-tools; do
  docker image inspect "${img}:${TARGET}" >/dev/null 2>&1 || { echo "Image ${img}:${TARGET} is not on this server." >&2; exit 1; }
done

echo "==> Rolling back ${CURRENT:-?} -> ${TARGET}"
AIS_TAG="${TARGET}" "${DC[@]}" up -d --no-build --remove-orphans

OK=0
for _ in $(seq 1 36); do
  state="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{end}}' "$("${DC[@]}" ps -q app)" 2>/dev/null || true)"
  if [ "${state}" = "healthy" ]; then OK=1; break; fi
  sleep 5
done
if [ "${OK}" != "1" ]; then
  echo "The app is not healthy on ${TARGET}. Look: docker compose --env-file ${ENV_FILE} logs --tail 50 app" >&2
  exit 1
fi

# Swap, so running the script again goes forward again.
echo "${TARGET}" > "${STATE}/current"
[ -n "${CURRENT}" ] && echo "${CURRENT}" > "${STATE}/previous"
echo "==> Done. Running tag: ${TARGET}. Newer tag kept as previous: ${CURRENT:-none}"
