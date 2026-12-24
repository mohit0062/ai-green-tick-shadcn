# Production checklist

Tick each line before going live. "Pending" means not done or not tested yet. Nothing here was pushed or deployed.

## Before the first deploy

- [ ] Server: Ubuntu, ports 22, 80, 443 open, Docker Engine and compose plugin installed. Docker build, compose up, down/up persistence and login through nginx were tested on a Mac (2026-12-24). **Pending: not yet run on the real Ubuntu server, and HTTPS is untested.**
- [ ] Domain `A` records point to the server.
- [ ] `.env.production` made from `.env.production.example`, `chmod 600`, not in git.
- [ ] `POSTGRES_PASSWORD`: random, letters and digits only. `ADMIN_SECRET`: 32+ characters (`openssl rand -hex 32`).
- [ ] `NEXT_PUBLIC_SITE_URL`: final `https://` address.
- [ ] `ADMIN_INSECURE_COOKIES`, `ADMIN_CODE_EDITOR`, `ADMIN_CODE_ROOT` are **not** set. The server refuses to start with `ADMIN_CODE_EDITOR=1`.
- [ ] Data moved: [DATABASE.md](DATABASE.md) "Move the data from SQLite". The report ends with `RESULT: OK`. The copy runs on a copy of `data/app.db`, never on the live file.
- [ ] Uploads copied into the `ais_data` volume under `/data/uploads`.

## First start

- [ ] `bash deploy/docker-deploy.sh` ends healthy. `curl -i http://SERVER_IP/api/health` shows `{"status":"ok"}`.
- [ ] HTTPS certificate done and nginx reloaded ([DEPLOYMENT.md](DEPLOYMENT.md) step 4). Admin sign-in works only over HTTPS.
- [ ] First super admin made. Password strong, kept in a password manager.
- [ ] Sign in, open each admin screen, publish one small change, see it on the site.
- [ ] Only ports 80 and 443 answer from outside. Port 5432 and 3000 do not.

## Email

- [ ] **Pending: real Resend send never tested.** Needs an account, a verified sending domain, then `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `LEAD_FROM` (all three).
- [ ] Send one test lead. Mail arrives. Check the `mail_outbox` row is `sent`.
- [ ] **Pending: SMTP is not built.** Resend is the only sender.

## Backups

- [ ] `docker compose --env-file .env.production --profile backup run --rm backup` ends `RESULT: OK`. Tested in Docker on a Mac (`RESULT: OK`). The script itself is tested on PostgreSQL 17 (`scripts/tests/backup.mjs`).
- [ ] Cron runs it daily. Cron is not set up yet (**pending**).
- [ ] **Pending: offsite copy.** Backups sit on the same server. Copy them to another place. The script only records `BACKUP_OFFSITE_TARGET`; it uploads nothing.
- [ ] One restore done into a new database and checked ([BACKUP_RESTORE.md](BACKUP_RESTORE.md)).

## Safety

- [ ] `git ls-files` shows no `.env*` (except the two `*.example` files), no `data/`, `*.db`, `*.dump`, uploads or backups. `.gitignore` covers them.
- [ ] Firewall on. SSH by key.
- [ ] Docker volumes are never removed with `down -v` on the server.
- [ ] Rollback tried once: `bash deploy/docker-rollback.sh`.

## Later

- [ ] Admin screens for "sign out everywhere" and "change my password" (API exists, no screen).
- [ ] Monitor `/api/health` from outside.
- [ ] Update the server and images on a schedule.
