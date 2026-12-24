# Backup and restore (PostgreSQL)

Scripts in `scripts/`. They need `DATABASE_URL` and the PostgreSQL 17 client tools (`pg_dump`, `pg_restore`) on PATH, or `PG_DUMP_BIN` / `PG_RESTORE_BIN`. On this computer: `/Users/apple/.local/pgsql/17/bin`. No shell is used; the password goes to the tools in `PGPASSWORD`, never on a command line, and is never printed.

## Make a backup

```
npm run backup              # node scripts/backup-pg.mjs
```

Safe while the site runs. It writes `BACKUP_DIR/<YYYYMMDD-HHMMSS>/` (UTC time):

| File | What |
|---|---|
| `db.dump` | `pg_dump --format=custom --no-owner --no-privileges` |
| `uploads.tar.gz` | the `ADMIN_DATA_DIR/uploads` folder (left out when there is none) |
| `manifest.json` | time, database (no password), row count per table, size and SHA-256 of each file, offsite target |

Folders are 0700, files 0600. The backup is verified before the script ends; a half-made backup is deleted. Exit code 0 only on success, so a cron job can alert on failure.

| Setting | Default | What |
|---|---|---|
| `BACKUP_DIR` | `<ADMIN_DATA_DIR or ./data>/backups-pg` | where backups go |
| `BACKUP_RETENTION_COUNT` | 14 | keep this many newest backups |
| `BACKUP_RETENTION_DAYS` | 0 (off) | also delete backups older than this |
| `BACKUP_OFFSITE_TARGET` | none | where you copy backups (`s3://bucket/path`, `user@host:/path`, `/mnt/disk`). Only recorded in the manifest. **Nothing is uploaded.** |

The newest backup is never pruned. `--no-prune` skips pruning.

## Check a backup

```
npm run backup:verify -- 20261224-094927
npm run backup:verify -- 20261224-094927 --compare-db postgresql://...   # also compare row counts with a database
```

Checks: every file against its SHA-256, `pg_restore --list` reads the dump, the uploads archive lists with no absolute or `..` paths. With `--compare-db`, every table count must equal the manifest.

## Restore

Always into a database you name. Restore into a new database first, check it, then switch.

```
createdb -h <host> -U <user> ais_restored
npm run backup:restore -- 20261224-094927 --target-url postgresql://user@host/ais_restored --uploads-dir /path/new-uploads           # dry run
npm run backup:restore -- 20261224-094927 --target-url postgresql://user@host/ais_restored --uploads-dir /path/new-uploads --confirm
```

- It verifies the backup first; a backup that fails verification changes nothing.
- `pg_restore --clean --if-exists --no-owner --single-transaction`: all or nothing.
- The uploads folder must be new or empty. Nothing there is overwritten.
- After the restore, row counts are compared with the manifest. It ends with `RESULT: OK`.
- The live database (same host, port and name as `DATABASE_URL`) is refused unless you add `--live`. Stop the site and make a fresh backup first. Then sign everyone out: `DELETE FROM sessions` (or use `scripts/restore-db.mjs`, which does this for backups made by the Backups page).

## In Docker

The `backup` service in `docker-compose.yml` runs `node scripts/backup-pg.mjs` with `pg_dump` 17 (the `ais-tools` image) and the `ais_data` volume. Backups land in `/data/backups-pg/<time>/` inside the volume:

```
docker compose --env-file .env.production --profile backup run --rm backup
docker compose --env-file .env.production --profile backup run --rm backup node scripts/backup-verify.mjs <name>
```

To get a backup off the server, copy it out of the volume (for example `docker run --rm -v ais_ais_data:/data -v "$PWD":/out alpine cp -r /data/backups-pg /out`). The Docker backup service was run on 2026-12-24 (Docker Desktop, compose): it wrote a backup and `backup-verify.mjs` ended `RESULT: OK`. **Pending: the offsite copy is manual and untested.**

## Backups page in the admin

The Backups page (super admin) makes, lists, checks, downloads and deletes the same backups as `npm run backup`: same folder (`BACKUP_DIR`, default `<ADMIN_DATA_DIR>/backups-pg`), same files, same retention count (`BACKUP_RETENTION_COUNT`, default 14). A backup made on the page can be restored with `npm run backup:restore`, and one made by cron shows up on the page. "Check" runs the same verification as `backup:verify` (checksums, `pg_restore --list`, uploads archive). Download and delete ask for your password. The page has no restore button; it shows the restore command. API: `/api/admin/backups`, `/api/admin/backups/<name>/{verify,download}`; the backup name is the id.

`scripts/restore-db.mjs` and the `backups` table are from the older page format (`meta.json`, `uploads/` folder); the page no longer reads or writes them.

## Tested

`scripts/tests/backup.mjs` (17 checks, PostgreSQL 17.12, throwaway server): backup, verify against the source, dry run, restore into a separate fresh database with equal counts on all 21 tables, uploads identical, live database refused, non-empty uploads folder refused, offsite recorded and nothing uploaded, malformed offsite refused, retention, a changed dump fails its checksum, a non-dump fails `pg_restore --list`, a restore of a damaged backup is refused.

Docker run: tested once by hand (Phase 9, Docker Desktop). Not tested: a real offsite copy, a cron schedule, a large database (time and size), cron scheduling, a restore over a live database with `--live`.
