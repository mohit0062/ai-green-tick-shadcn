# Architecture

One Next.js 16 app (React 19) serves the public site and the admin. One PostgreSQL 17 database. No outside service is required.

```
visitor / admin -> nginx -> Next.js app -> PostgreSQL 17
                              |-> /data  uploads, admin backups, backups-pg
                              |-> Resend (lead email, optional)
```

## Parts

| Part | Where | Job |
|---|---|---|
| Public pages | `src/app/*`, `src/components`, `src/content` | The website. Text comes from the database when a section was published in the admin, else from the built-in default. |
| Admin screens | `src/app/admin`, `src/lib/admin` | Pages, menus, SEO, settings, forms inbox, media, posts, users, roles, audit, backups. |
| API | `src/app/api/admin/*`, `/api/forms`, `/api/preview`, `/api/health` | Every admin handler is wrapped by `route()` in `src/lib/server/http.ts`: origin check, rate limit, session, permission, zod, CSRF, errors. See [SECURITY.md](SECURITY.md). |
| Server code | `src/lib/server/*` | `db.ts` (data layer), `auth.ts`, `content.ts`, `media/`, `backup/`, `forms/`, `mail.ts` + `outbox.ts` (lead email), `ratelimit.ts`. |
| Prisma core | `src/lib/server/core/*` | `prisma.mjs` (client, pool, UTC), `envcheck.mjs` (start-up check), `password.mjs`, `paths.mjs`. |
| Schema | `prisma/schema.prisma`, `prisma/migrations/*` | 20 models, 3 migrations. See [DATABASE.md](DATABASE.md). |
| Scripts | `scripts/*.mjs` | `admin-create`, `backup-pg`, `backup-verify`, `restore-pg`, SQLite-to-PostgreSQL copy, tests. |
| Deploy | `Dockerfile`, `docker-compose.yml`, `nginx/`, `deploy/docker-*.sh` | Docker path. `deploy/*.service`, `setup-server.sh`, `Caddyfile.example` are the older SQLite-era path. |
| CI | `.github/workflows/ci.yml` | Checks on push and pull request. |

## Data flows

**Page text.** Admin saves a draft, then publishes. `sections` holds the live JSON, `section_versions` the history. The public page reads the live row. No row means the built-in default shows.

**Form lead.** Visitor posts to `/api/forms`. In one database transaction the server saves the lead (`form_submissions`) and an email job (`mail_outbox`). The visitor then gets the answer. A worker sends the email through Resend and retries with growing waits. A failed email never loses the lead. With no Resend settings no email job is queued, and a log line says so. After repeated failures a job gets status `dead`.

**Sign-in.** Cookie `__Host-ais_admin`, token kept as an HMAC in `sessions`. 2 hours idle, 12 hours total. Passwords are scrypt hashes.

**Pictures.** Type read from bytes, 5 MB and 8000 px limits, metadata stripped, saved in `ADMIN_DATA_DIR/uploads`, row in `media`. Served by the app.

**Backups.** Two ways, both write `pg_dump` custom format plus the uploads. Admin Backups page: `ADMIN_DATA_DIR/backups`. Script `npm run backup`: `BACKUP_DIR/<time>/` with checksums. See [BACKUP_RESTORE.md](BACKUP_RESTORE.md).

## Choices

| Choice | Why |
|---|---|
| PostgreSQL + Prisma 7 with `@prisma/adapter-pg` | Real server database, migrations, backups with standard tools. Table and column names kept from SQLite so row shapes did not change. |
| One global advisory lock for write transactions | Same effect as SQLite `BEGIN IMMEDIATE`. The hourly form caps and slug checks rely on it. Limit: writes are serial. |
| Rate limits in PostgreSQL | No Redis to run. One `INSERT ... ON CONFLICT` per request. |
| scrypt kept, no Argon2id | No gap found in the audit. Argon2id would need a native package. |
| `output: "standalone"` only when `NEXT_STANDALONE=1` | Small Docker image; plain `next build` stays as before. |
| Images built on the server, no registry | One server, no extra service. |

## Not part of this app

No separate API server, no queue service, no cache, no SMTP (Resend only; SMTP is not built).
