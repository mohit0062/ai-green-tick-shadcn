# Database (PostgreSQL + Prisma)

Branch `admin-pg`. The admin used SQLite (`node:sqlite`, `data/app.db`). It now uses PostgreSQL through Prisma 7.10.1 (`@prisma/client`, `@prisma/adapter-pg`, `pg`). Design, features, ids, users and password hashes are unchanged.

## Setup

| Item | Value |
|---|---|
| Env var | `DATABASE_URL=postgresql://user:pass@host:5432/dbname` (required when the server first uses the DB; not needed for `next build`) |
| Optional | `DATABASE_POOL_MAX` (default 10) |
| Validation | zod, in `src/lib/server/core/prisma.mjs` |
| Apply schema | `npx prisma migrate deploy` (`npm run db:deploy`) |
| Create first admin | `DATABASE_URL=... npm run admin:create` |
| Files still on disk | uploads in `ADMIN_DATA_DIR/uploads` (default `./data/uploads`), backup folders in `ADMIN_DATA_DIR/backups` |

`prisma generate` runs on `npm install` (postinstall) and needs no database.

## Schema

`prisma/schema.prisma` models all 18 SQLite tables plus `schema_migrations` kept as history, plus `mail_outbox` (migration `20261224000003_mail_outbox`, lead email queue; see `docs/ADMIN.md` section 6). 22 models (`ad_spend`, `click_events` from migration `20261224000004_leads`, which also adds lead columns to `form_submissions`).

The connection pool sets `TimeZone=UTC` on each connection: the Prisma pg adapter sends dates without a zone, so without it a server in another zone stores app-written times shifted against SQL `now()`. Note: any rows copied into a non-UTC test server before this fix carry that shift.

`login_attempts` also holds the API request counters (keys `rl:...`, see `docs/SECURITY.md`). Model and column names are the old snake_case names, so rows keep their shape.

| Topic | Decision |
|---|---|
| ids | `Int @default(autoincrement())` (Postgres serial). Same values as before. |
| Text timestamps (`created_at` ...) | `timestamptz(3)`. The app turns them back into ISO strings at the edge (`iso()` in `db.ts`). |
| Epoch milliseconds (`sessions.*_at`, `login_attempts.window_start/locked_until`) | `BigInt` (code converts with `Number()` / `BigInt()`). |
| JSON text | `jsonb`: sections, section_versions, form_submissions.data_json, site_settings, site_menus, posts, post_versions. |
| JSON kept as `text` | `audit_log.before_json` / `after_json`. They are cut at 20,000 characters and end in `...[cut]`, which is not valid JSON. |
| 0/1 integers | `boolean` (`builtin`, `disabled`, `consent`). Forms API still returns `consent` as 0/1 and `data_json` as text. |
| Foreign keys | Same as SQLite: role_permissions -> roles / permissions (cascade), users -> roles, sessions -> users (cascade), post_versions -> posts. |
| Indexes | All 10 kept, except `audit_at (id DESC)` (the primary key already serves it). |

Raw SQL migration `prisma/migrations/20261224000002_pg_extras` adds what Prisma cannot model:

- `audit_log` append-only triggers: UPDATE, DELETE and TRUNCATE raise `audit_log is append-only`.
- CHECK constraints: `media.ext`, `site_menus.name`, `posts.type`, `posts.status`, `post_versions.kind`.
- Partial unique index `posts_slug_live (type, slug) WHERE deleted_at IS NULL`.
- Unique index on `lower(users.email)` (replaces `COLLATE NOCASE`).
- Seed rows: 24 permissions, 3 built-in roles (ids 1 to 3), 33 role grants. The roles id counter is moved past them.

Write transactions take one global advisory lock first (`tx()` in `src/lib/server/db.ts`). This matches `BEGIN IMMEDIATE` in SQLite, and the hourly form caps, slug checks and login limits rely on it.

Scheduled backups, verify and restore from the command line: `docs/BACKUP_RESTORE.md`.

`pg_dump` backups: the Backups page and `scripts/restore-db.mjs` run `pg_dump` / `pg_restore` (custom format, file `db.dump`). They need the PostgreSQL client tools on PATH (or `PG_DUMP_BIN`, `PG_RESTORE_BIN`). Use client tools of the same major version as the server. Old `app.db` backup folders show as "files missing".

## Move the data from SQLite

1. Make a copy of the live file (safe while the app runs, read-only on the source):
   `sqlite3 data/app.db ".backup '/path/to/pre-pg/app.db'"` then `sqlite3 /path/to/pre-pg/app.db "PRAGMA integrity_check"`.
2. Make an empty database and apply the schema: `DATABASE_URL=postgresql://... npx prisma migrate deploy`.
3. Copy: `DATABASE_URL=postgresql://... node scripts/migrate-sqlite-to-pg.mjs --source /path/to/pre-pg/app.db`.
4. Read the report. It must end with `RESULT: OK`. It prints, per table, row counts on both sides and a SHA-256 over every row (values normalised the same way on both sides; no row values are printed), orphan checks for every foreign key, and the id counters.
5. Run again at any time: it upserts by primary key, so it is repeatable. `--verify-only` only prints the report. `audit_log` rows are never updated (append-only).

The script refuses a path ending in `data/app.db`, opens the source read-only, and runs in one transaction (all or nothing).

Result on the pre-migration copy `/Users/apple/ais-backups/pre-pg-20261224-142108/app.db` (test PostgreSQL 17.12): 19 tables, all counts and hashes equal, 0 orphans, counters OK. Rows: permissions 24, roles 3, role_permissions 33, users 1, sessions 3, audit_log 12, form_submissions 1, schema_migrations 7, the rest 0. Sessions are copied too, but their cookies were made with the old secret; people can simply sign in again.

## Passwords

The scrypt hash format (`scrypt$N$r$p$salt$key`) is untouched and is copied byte for byte. Users made in the old format log in on PostgreSQL (the integration tests create users with `hashPassword` and sign in through the real login route).

## Tests

No Docker needed. `scripts/test-pg.mjs start|stop` runs a throwaway PostgreSQL on 127.0.0.1:55432 with data in `/tmp/ais-pg17` (trust auth, loopback only), using `~/.local/pgsql/17/bin` when present, else the `embedded-postgres` devDependency. `scripts/test-pg-db.mjs <name> --fresh` creates an empty database.

```
node scripts/test-pg.mjs start
node scripts/test-pg-db.mjs ais_srv --fresh
export DATABASE_URL=postgresql://ais@127.0.0.1:55432/ais_srv
npx prisma migrate deploy
npx next build && ADMIN_DATA_DIR=$(mktemp -d) ADMIN_SECRET=<32+ chars> ADMIN_TRUST_PROXY=1 FORMS_HOURLY_CAP=5 npx next start -p 3200 &
ADMIN_DATA_DIR=<same dir> BASE=http://localhost:3200 FORMS_HOURLY_CAP=5 node scripts/admin-test.mjs   # also runs scripts/tests/*.mjs
```

Test scripts read the database through `scripts/tests/pg-sync.mjs` (a synchronous query helper for tests only). Part 1e of `scripts/tests/d.mjs` (file backup and CLI restore of the SQLite era) is not ported and is skipped unless `D_PART_1E=1`.

## Rollback

Nothing on branch `admin-integration` was changed, and `data/app.db` was never written to.

1. Stop the app on `admin-pg`.
2. Check out branch `admin-integration` (SQLite) and start it. It reads `data/app.db` as before.
3. The pre-migration copy is in `/Users/apple/ais-backups/pre-pg-20261224-142108/` (`app.db`, `migrations/`, `row-counts.txt`). Copy it back over `data/app.db` only if the live file is damaged.

Changes made in PostgreSQL after the switch are not copied back to SQLite.

## Known limits

- `pg_dump` / `pg_restore` backup paths ran against the throwaway PostgreSQL 17 only (backup, list, download, delete over HTTP; `scripts/restore-db.mjs --check` and a full restore into a test database). A restore deletes all sessions and adds one `backups.restore` audit row, so the migration report's `--verify-only` then shows a mismatch on `sessions` and `audit_log`: expected.
- The row-by-row copy in the migration script is fine for thousands of rows; batch it for millions.
- Checked in Docker on 2026-12-24 (Docker Desktop, `postgres:17-alpine`): compose builds `DATABASE_URL` from `POSTGRES_*`, the `migrate` service applies the 3 migrations, and data survives `down` / `up`. Other tests used PostgreSQL 17.12 from `~/.local/pgsql/17`.
