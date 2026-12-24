# Security (admin and API)

What protects the admin, where it lives, and what is still open. Branch `admin-pg`.

## Every API request

All handlers go through `route()` in `src/lib/server/http.ts`. `npm run admin:check` fails the build checks if a handler does not. Order:

1. **Origin check** on POST/PUT/PATCH/DELETE: the `Origin` header must match the host.
2. **Rate limit**, counted in PostgreSQL (table `login_attempts`, keys `rl:pub:<address>` and `rl:u:<user id>`; no Redis). Public routes: `API_RATE_PUBLIC_PER_MIN` per address (default 120). Signed-in users: `API_RATE_USER_PER_MIN` (default 600). Over the limit: 429. One `INSERT ... ON CONFLICT` per request. If the database check fails, the request is let through and the error is logged.
3. **Session**: cookie `__Host-ais_admin` (httpOnly, SameSite=Lax, Secure in production). The token is stored only as an HMAC. Ends after 2 hours idle or 12 hours total. Checked on every request: a disabled user is signed out at once.
4. **Permission** on the server (`users.manage`, `content.edit`, ...). Three built-in roles: super admin, editor, viewer. Backups and the code editor also need the super admin role itself.
5. **Path parameters** (zod): 1 to 200 characters, no control characters; each route checks its own id format.
6. **Query string** (zod `query` schema on the route): bad value is 400 with the field names.
7. **CSRF token** (`x-csrf-token`, from `/api/admin/auth/me`), tied to the session, on every state change.
8. **Body**: at most 512 KB, JSON, strict schema (unknown fields rejected).
9. **Errors**: known errors return `{ ok: false, error: { message, details } }`. Anything else returns "Something went wrong on the server." The log line has the method, path and message only: no stack, no body.

## Sign-in

- scrypt hashes (`scrypt$N$r$p$salt$key`), kept. Phase 1 found them strong; Argon2id was not added (no gap found, and it would need a native package).
- Limits in PostgreSQL: 5 wrong tries per email and address lock for 15 minutes; 30 per address; plus the public request limit. Failed sign-ins are audited, at most 200 per 15 minutes.
- **Sign out on every device**: `POST /api/admin/auth/logout-all` ends all sessions of the caller.
- **Change own password**: `POST /api/admin/auth/password` `{ currentPassword, newPassword }`. Checks the current one (rate limited), needs a strong new one that is different, then ends every session of the user. Audited.
- A super admin's password reset, role change or disable of another user ends that user's sessions.

## Start-up check

`src/instrumentation.ts` runs `src/lib/server/core/envcheck.mjs` when the server starts. In production a wrong setting stops the server (for example `DATABASE_URL` missing, `ADMIN_SECRET` under 32 characters, `ADMIN_CODE_EDITOR=1`, half of the email settings). In development it only warns. Messages name the variable, never its value.

## Kept as they were

- Security headers and CSP: `next.config.ts` (owned by branch `admin-docker`, not changed here).
- Uploads: PNG, JPEG, WebP, GIF only, type read from bytes, 5 MB, 8000 px a side, metadata stripped.
- Audit log is append-only (database triggers).

## Database clock

The Prisma pg adapter sends dates without a zone. The pool now sets `TimeZone=UTC` on every connection (`src/lib/server/core/prisma.mjs`), so times written by the app and SQL `now()` agree on any server. Before this, a server set to a non-UTC zone stored app times shifted against `now()`.

## Server and secrets

- Docker: only nginx opens ports. The database and the app have no published ports. The app runs as the non-root user `node`. nginx limits uploads to 8 MB and adds headers (`nginx/conf.d/default.conf`).
- `/api/health` answers only `ok` or `down`. No version, no error text.
- Secrets live in `.env.production` (mode 600) and `.env.local`. Both are ignored by git, as are `data/`, `*.db`, `*.dump`, `/backups*/`, uploads. Only `.env.example` and `.env.production.example` are tracked, with placeholders.
- The lead email key is `RESEND_API_KEY`. It is never logged. Mail errors in `mail_outbox.last_error` hold the sender's answer, not the key.
- The code editor (`ADMIN_CODE_EDITOR=1`) must stay off online. The start-up check refuses it in production.
- CI uses throw-away passwords and a service database only. It has no deploy step and no secrets.
- **Pending:** no outside security test or penetration test has been done. Docker and nginx (HTTP, port 8089) ran on a Mac in Phase 9/10; HTTPS and certbot were not run for real.

## Open

- No admin screen yet for "sign out everywhere" and "change my password" (API only; the design was not to be changed).
- Login lockout per email and address: see `docs/ADMIN.md` section 12.
- The public limit uses one shared address when `ADMIN_TRUST_PROXY` is not 1.

## Tests

`scripts/tests/sec.mjs` (9 offline + 23 against a running server): env rules, query and path checks, 403 before 400, unknown fields, no stack in errors, CSRF on logout-all, password change rules and revocation, logout-all, disabled user, 429 after the public limit, a different address not limited, counter in the database.
