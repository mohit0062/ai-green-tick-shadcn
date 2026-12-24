# Setup (your own computer)

For a server, see [DEPLOYMENT.md](DEPLOYMENT.md).

## You need

| Thing | Version | Note |
|---|---|---|
| Node | 24 or newer | `package.json` says `>=24`. On this Mac: `/Users/apple/.local/node-v26.14.0-darwin-arm64/bin` (not on PATH). |
| PostgreSQL | 17 | A server, plus `pg_dump` and `pg_restore` 17 for backups. On this Mac: `/Users/apple/.local/pgsql/17/bin`. |
| npm | comes with Node | Use `npm ci` (uses `package-lock.json`). |

Docker is not needed for development.

## Steps

1. `export PATH=/Users/apple/.local/node-v26.14.0-darwin-arm64/bin:$PATH`
2. `npm ci` (this also runs `prisma generate`; no database needed).
3. `cp .env.example .env.local`. Fill in `DATABASE_URL` and `ADMIN_SECRET`.
4. Make an empty database, then `npx prisma migrate deploy` (same as `npm run db:deploy`).
5. First super admin: `npm run admin:create`. It asks for email, name and a hidden password.
6. `npm run dev`. Site: <http://localhost:3000>. Admin: <http://localhost:3000/admin>.

To move data from the old SQLite file, see [DATABASE.md](DATABASE.md) ("Move the data from SQLite").

## A throwaway database for tests

No Docker. This starts PostgreSQL on `127.0.0.1:55432` with data in `/tmp`, trust login, loopback only. Never use it for real data.

```
node scripts/test-pg.mjs start
node scripts/test-pg-db.mjs ais_dev --fresh
export DATABASE_URL=postgresql://ais@127.0.0.1:55432/ais_dev
npx prisma migrate deploy
```

Stop it: `node scripts/test-pg.mjs stop`.

## Checks

| Check | Command | Needs |
|---|---|---|
| Types | `npx tsc --noEmit` | nothing |
| Lint | `npm run lint` | nothing |
| Unit tests | `node scripts/unit-test.mjs` | a **fresh** migrated database (it writes one audit row that cannot be deleted) |
| Handler checks | `npm run admin:check` | nothing |
| Admin tests | `npm run admin:test` | a fresh migrated database, a running built server, same `DATABASE_URL`, `BASE`, `ADMIN_DATA_DIR`. Runs every `scripts/tests/*.mjs`. Exact steps: [DATABASE.md](DATABASE.md), "Tests". |
| Build | `npm run build` | nothing (no database) |

The same checks run in `.github/workflows/ci.yml` (see [DEPLOYMENT.md](DEPLOYMENT.md), "CI").

## Using the admin

[ADMIN.md](ADMIN.md).
