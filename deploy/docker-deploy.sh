#!/usr/bin/env bash
# Build and start the Docker setup. Run ON THE SERVER, from the project folder:
#
#   bash deploy/docker-deploy.sh            # tag = date + git commit
#   bash deploy/docker-deploy.sh v12        # your own tag
#
# What it does:
#   1. Checks Docker and .env.production.
#   2. Saves a copy of the database to backups-docker/ (only when the db container is already running).
#   3. Builds the images ais-app:<tag> and ais-tools:<tag>. The old tag stays on disk.
#   4. Starts everything with that tag. The "migrate" container applies new database migrations first.
#   5. Waits for the app health check. If it fails, it goes back to the previous tag by itself.
#   6. Remembers the tag in .docker-release/current and the old one in .docker-release/previous.
#
# Needs: docker with the compose plugin, user in the "docker" group. No registry login, nothing is pushed.
# Database migrations are NOT undone by a rollback (see docs/DEPLOYMENT.md). The dump in step 2 is the way back.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT}"

ENV_FILE=".env.production"
STATE=".docker-release"
KEEP_TAGS=3
DC=(docker compose --env-file "${ENV_FILE}")

command -v docker >/dev/null || { echo "Docker is not installed." >&2; exit 1; }
docker compose version >/dev/null 2>&1 || { echo "The docker compose plugin is missing." >&2; exit 1; }
[ -f "${ENV_FILE}" ] || { echo "${ENV_FILE} not found. Copy .env.production.example and fill it in." >&2; exit 1; }
if grep -Eq 'CHANGE_ME' "${ENV_FILE}"; then
  echo "${ENV_FILE} still has CHANGE_ME values." >&2; exit 1
fi
if ! grep -Eq '^ADMIN_SECRET=.{32,}$' "${ENV_FILE}"; then
  echo "ADMIN_SECRET in ${ENV_FILE} is missing or shorter than 32 characters." >&2; exit 1
fi

TAG="${1:-$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD 2>/dev/null || echo nogit)}"
case "${TAG}" in
  *[!A-Za-z0-9._-]* | "" | -*) echo "Tag may use letters, digits, dot, dash and underscore only." >&2; exit 1 ;;
esac

mkdir -p "${STATE}"
PREV="$(cat "${STATE}/current" 2>/dev/null || true)"
echo "==> New tag: ${TAG} (current: ${PREV:-none})"

# 2. Database copy before anything changes.
if "${DC[@]}" ps --status running --services 2>/dev/null | grep -qx db; then
  mkdir -p backups-docker
  OUT="backups-docker/pre-${TAG}.dump"
  echo "==> Saving the database to ${OUT}"
  (umask 077; "${DC[@]}" exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "${OUT}")
else
  echo "==> No running database yet (first deploy). Skipping the copy."
fi

# 3. Build.
echo "==> Building images"
AIS_TAG="${TAG}" "${DC[@]}" build

# 4. Start.
echo "==> Starting"
if ! AIS_TAG="${TAG}" "${DC[@]}" up -d --remove-orphans; then
  echo "Start failed." >&2
  FAILED=1
fi

# 5. Wait for the app (up to 3 minutes).
OK=0
if [ -z "${FAILED:-}" ]; then
  for _ in $(seq 1 36); do
    state="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{end}}' "$("${DC[@]}" ps -q app)" 2>/dev/null || true)"
    if [ "${state}" = "healthy" ]; then OK=1; break; fi
    sleep 5
  done
fi

if [ "${OK}" != "1" ]; then
  echo "The app did not become healthy. Logs:" >&2
  AIS_TAG="${TAG}" "${DC[@]}" logs --tail 40 migrate app >&2 || true
  if [ -n "${PREV}" ]; then
    echo "==> Going back to ${PREV}" >&2
    AIS_TAG="${PREV}" "${DC[@]}" up -d --no-build --remove-orphans || true
  fi
  exit 1
fi

# 6. Remember.
[ -n "${PREV}" ] && [ "${PREV}" != "${TAG}" ] && echo "${PREV}" > "${STATE}/previous"
echo "${TAG}" > "${STATE}/current"

# Keep the newest ${KEEP_TAGS} tags of each image. The two in use are always kept.
for img in ais-app ais-tools; do
  docker images "${img}" --format '{{.Tag}}' | grep -v '^<none>$' | sed -n "$((KEEP_TAGS + 1)),\$p" \
    | while read -r t; do
        [ "${t}" = "$(cat "${STATE}/current")" ] || [ "${t}" = "$(cat "${STATE}/previous" 2>/dev/null)" ] || docker rmi "${img}:${t}" >/dev/null 2>&1 || true
      done
done

echo "==> Done. Running tag: ${TAG}. Previous: $(cat "${STATE}/previous" 2>/dev/null || echo none)"
