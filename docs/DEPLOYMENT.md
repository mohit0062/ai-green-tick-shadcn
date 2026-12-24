# Deployment

Two ways to run the site and the admin. Pick one.

| | Docker (this page) | Oracle VM with systemd + Caddy |
|---|---|---|
| Where | Any Ubuntu VPS (22.04 / 24.04, amd64 or arm64) | Oracle Cloud Always Free VM |
| Parts | `nginx` + `app` + `db` (PostgreSQL 17) in containers | Node, Caddy, `ais.service` on the host |
| Files | `Dockerfile`, `docker-compose.yml`, `nginx/`, `deploy/docker-*.sh` | `deploy/setup-server.sh`, `deploy/deploy.sh`, `deploy/ais.service`, `deploy/Caddyfile.example` |
| Guide | Below | [DEPLOY.md](DEPLOY.md) |

The Oracle path is kept as it was. It documents the SQLite-era layout (`/var/lib/ais/app.db`). The database is now PostgreSQL ([DATABASE.md](DATABASE.md)), so that path needs a `DATABASE_URL` and a Postgres server added before it works again. `deploy/backup.sh` there uses `sqlite3` and does not work with PostgreSQL. Use Docker for a new server.

Before going live, go through [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md). Settings: `.env.production.example` (Docker) and `.env.example` (your computer). Local setup: [SETUP.md](SETUP.md).

## Docker path

### What runs

```
visitor -> nginx (80/443) -> app (Next.js, port 3000, inside only) -> db (PostgreSQL 17, inside only)
                                   |
                                   +-> /data volume: uploads + admin backups
```

| Service | Image | Job | Health check |
|---|---|---|---|
| `db` | `postgres:17-alpine` | Database. Volume `ais_pgdata`. | `pg_isready` |
| `migrate` | `ais-tools:<tag>` | Runs `prisma migrate deploy`, then exits. | exits 0 |
| `app` | `ais-app:<tag>` | Site + admin. Non-root user `node`. Volume `ais_data` at `/data`. | `GET /api/health` (runs `SELECT 1`) |
| `nginx` | `nginx:1.27-alpine` | Public door. Gzip, 8 MB upload limit, headers. | `/nginx-health` |
| `certbot` | `certbot/certbot` | Only run by hand for HTTPS certificates. | none |

Only nginx opens ports. The database and the app are not reachable from outside. Every service has `restart: unless-stopped`, so all come back after a reboot.

Data lives in named volumes. They survive `docker compose down` and every deploy. `docker compose down -v` deletes them: never use `-v` on the server.

| Volume | Holds |
|---|---|
| `ais_pgdata` | the database |
| `ais_data` | `/data/uploads` (pictures), `/data/backups` (admin Backups page) |
| `ais_letsencrypt`, `ais_certbot_www` | HTTPS certificates |

### 1. Server

1. Ubuntu VPS. Open ports 22, 80, 443 (firewall and the provider's panel).
2. Install Docker Engine and the compose plugin from [Docker's Ubuntu guide](https://docs.docker.com/engine/install/ubuntu/). Add your user to the `docker` group, then log in again.
3. Point your domain's `A` records (`@` and `www`) to the server IP.

### 2. Get the code and settings

```
git clone <your repo> ais && cd ais && git checkout admin-docker
cp .env.production.example .env.production
chmod 600 .env.production
nano .env.production
```

Fill at least `POSTGRES_PASSWORD`, `ADMIN_SECRET` (`openssl rand -hex 32`) and `NEXT_PUBLIC_SITE_URL`. Every variable is explained in the file. `NEXT_PUBLIC_*` values are baked in at build time, so changing them needs a new deploy.

### 3. First start (plain HTTP)

```
bash deploy/docker-deploy.sh
```

It builds the images, starts all services, applies migrations, and waits for the app to be healthy. Check: `curl -i http://SERVER_IP/api/health` shows `{"status":"ok"}`.

Sign-in cookies are secure-only, so admin sign-in works only over HTTPS. Do step 4 before using `/admin`.

### 4. HTTPS (Let's Encrypt)

`nginx/https.conf.template` is a template only. Nothing loads it by itself. Its header lists the exact commands:

1. `sed 's/example.com/your.domain/g' nginx/https.conf.template > /tmp/https.conf`
2. Get the certificate (port 80 must be up from step 3):
   ```
   docker compose --env-file .env.production --profile certbot run --rm certbot certonly --webroot -w /var/www/certbot -d your.domain -d www.your.domain --email you@your.domain --agree-tos --no-eff-email
   ```
3. `cp nginx/conf.d/default.conf nginx/default.http.bak && cp /tmp/https.conf nginx/conf.d/default.conf`
4. `docker compose --env-file .env.production exec nginx nginx -t && docker compose --env-file .env.production exec nginx nginx -s reload`
5. Renewal, about twice a month (cron): `docker compose --env-file .env.production --profile certbot run --rm certbot renew && docker compose --env-file .env.production exec nginx nginx -s reload`

### 5. First super admin

```
docker compose --env-file .env.production run --rm migrate node scripts/admin-create.mjs
```

It asks for email, name and password (or set `ADMIN_EMAIL` and `ADMIN_PASSWORD` with `-e`). It reads `ADMIN_SECRET` from the env file and writes no `.env.local`. See [ADMIN.md](ADMIN.md) for using the admin.

### 6. Update

```
git pull
bash deploy/docker-deploy.sh
```

Each run makes a tag (`date-commit`). It saves a database copy to `backups-docker/pre-<tag>.dump` (when the db is running), builds, starts, and waits for health. If the new version is not healthy in 3 minutes, it starts the previous tag by itself. It keeps the 3 newest image tags.

### Rollback

```
bash deploy/docker-rollback.sh            # to the previous tag
bash deploy/docker-rollback.sh <tag>      # to a tag you name
```

It starts the older images. It does not build. Running it again goes forward again.

**Limit:** a rollback does not undo database migrations. Most migrations only add things, and older code keeps working. If a migration removed or renamed something, restore the copy taken before that deploy:

```
docker compose --env-file .env.production stop app
docker compose --env-file .env.production exec -T db sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists' < backups-docker/pre-<tag>.dump
bash deploy/docker-rollback.sh
```

### Backups

- Admin **Backups** page: writes a database dump and the uploads into `/data/backups` (volume `ais_data`). The app image includes `pg_dump` and `pg_restore` 17 for this.
- Scheduled backup (checksums, verify, retention): the `backup` service. It uses the `ais-tools` image, which also has `pg_dump` 17, and writes `/data/backups-pg/<time>/` in volume `ais_data`:
  ```
  docker compose --env-file .env.production --profile backup run --rm backup
  ```
  Cron example (daily 02:30): `30 2 * * * cd /home/ubuntu/ais && docker compose --env-file .env.production --profile backup run --rm -T backup >> /var/log/ais-backup.log 2>&1`. Verify and restore: [BACKUP_RESTORE.md](BACKUP_RESTORE.md) (run the same scripts with `run --rm backup node scripts/backup-verify.mjs <name>`).
- Deploy copies: `backups-docker/pre-<tag>.dump` on the host.
- All of these sit on the same server. Copy them elsewhere. Example: `rsync -az server:ais/backups-docker/ ~/ais-backups/`. The scripts upload nothing (**offsite: pending**).
- Test a restore once on a quiet day.

### Lead email

Set `RESEND_API_KEY`, `LEAD_NOTIFY_TO` and `LEAD_FROM` in `.env.production` (all three), then run `bash deploy/docker-deploy.sh`. Leads are saved first and email is retried from a queue, so a failed send loses nothing. **Pending: no real Resend send has been tested. SMTP is not built.**

### CI

`.github/workflows/ci.yml` runs on push and pull request: `npm ci`, `tsc`, lint, unit tests and handler checks on a PostgreSQL 17 service, build, the admin tests against the built server, and a Docker build of both image targets. **Pending: it has never run on GitHub** (no remote, nothing pushed).

### What is untested

Tested on 2026-12-24 with Docker Desktop on a Mac (Node 24 alpine images, compose, HTTP on port 8089): build, `up`, health, first admin (`admin-create` in the `migrate` container), login through nginx, publish, upload, lead form, `restart`, `down` then `up` (no `-v`), and the backup service. After `down` / `up` the app marks all pages and content reads stale at start-up (`REVALIDATE_ON_START`, `/api/internal/revalidate`), so published text, posts, menus, settings and SEO come from PostgreSQL again.

Not tested: HTTPS and certbot, `deploy/docker-deploy.sh` and `docker-rollback.sh`, an amd64 image, a real Ubuntu server, the posts, menus, settings and SEO screens after `down` / `up` (the same start-up refresh covers them, only the home text was checked).

### Useful commands

| Do | Command (add `--env-file .env.production` after `docker compose`) |
|---|---|
| Status | `docker compose ps` |
| App log | `docker compose logs --tail 100 -f app` |
| Stop all (data stays) | `docker compose down` |
| Database shell | `docker compose exec db sh -c 'psql -U "$POSTGRES_USER" "$POSTGRES_DB"'` |

### Local test on a Mac or PC

Use a test env file, other ports and plain-HTTP cookies. Never use the real data.

```
cp .env.production.example .env.test   # fill with throw-away values, add ADMIN_INSECURE_COOKIES=1 and HTTP_PORT=8080
export APP_ENV_FILE=.env.test
docker compose --env-file .env.test -p ais-test up -d --build
docker compose --env-file .env.test -p ais-test down -v     # -v is fine here: it removes only the test data
```

`APP_ENV_FILE` tells the app container which file to read (default `.env.production`). Do not combine this with the real `.env.production` volumes: `-p ais-test` keeps the test volumes apart.

### Known limits

- One server, one app container. No zero-downtime switch: a deploy restarts the app for a few seconds.
- Images are built on the server. No registry is used.
- `NEXT_PUBLIC_SITE_URL` is a build argument: a wrong value needs a rebuild.
