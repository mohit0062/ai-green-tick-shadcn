# Part D: code editor, backups, command-line restore

Branch `admin-part-d`, base `e527b44`. No push, no deploy, no new dependency.

## The honest limit (read this first)

- The code editor is **not a sandbox against a super admin**. A super admin who can save a `.tsx` file can run code on the machine under `next dev`. The guards protect against mistakes and against a stolen low-privilege account. Nothing more.
- **Never turn it on for a deployed site.** It refuses on Vercel and outside `next dev`, and it must stay off anywhere except your own computer.
- The paths rule has a small gap that cannot be closed from Node: between the final check and the rename, a local process that can already write to the project could swap a folder. That needs local file access, which a super admin on `next dev` already has.
- Backups hold password hashes, session hashes and lead data. Treat the backup folder and any download like a secret.

## Code editor

On only when **all** are true: `ADMIN_CODE_EDITOR=1`, `NODE_ENV=development` (`next dev`), `VERCEL` unset, `Host` header is `localhost` or `127.0.0.1` (port allowed), and the signed-in user has role key `super_admin` (the key is checked, not just the permission `code.edit`). Otherwise the page shows why it is off and the API answers 403 (401 with no session).

| Rule | Where |
|---|---|
| Step-up password on every read, preview, save, rollback (`confirmPassword`, limited by the existing rate limit) | `src/lib/server/code/service.ts` |
| Path: ASCII segments only, no `..`, no absolute, no `\`, no null byte; `resolve` then `lstat` on every part (no symlink, no hard link) then `realpath` + root prefix check, and the real path must equal the asked path (blocks case tricks on macOS) | `src/lib/server/code/core.mjs` |
| Existing files only. No create, rename or delete | same |
| Allow: `src/components/**`, `src/content/**`, `src/app/**/page.tsx`; extensions `.tsx .ts .css .json` | same |
| Deny (wins; compared in lower case): `.env*`, `.git*`, `node_modules`, `.next*`, `data/`, `backups/`, `db/`, `scripts/`, `src/lib/server/`, `src/lib/admin/`, `src/app/admin/`, `src/app/api/`, `src/components/admin/`, `src/cms/`, `next.config.*`, `package*.json`, `tsconfig*.json`, `proxy.*`, `middleware.*` | same |
| 200 KB max, strict UTF-8, no null byte | same |
| Syntax check in this process: TypeScript `transpileModule` (dynamic import), `JSON.parse`, a bracket check for CSS. No child process, no shell, no build. A save with syntax errors is refused (422) | same |
| Preview = line diff + syntax result; writes nothing | `/api/admin/code/preview` |
| The editor must still hold the hash it opened (409 if the file changed on disk) | save |
| Old full text + SHA-256 stored in `code_file_versions` before an atomic write (temp file in the same folder, fsync, re-check, rename) | save |
| Rollback = a new version: the current text is stored, then the old text is written. Nothing is deleted. The stored text is checked against its hash first | `/api/admin/code/rollback` |
| Audit rows hold path and the two hashes only (`shaBefore`, `shaAfter`), never text | `code.read`, `code.save`, `code.rollback` |

Way out when a bad edit breaks the site or `/admin`:

```
node scripts/restore-file.mjs src/components/foo.tsx          # list versions
node scripts/restore-file.mjs src/components/foo.tsx 12       # write version 12 back
```

Routes (all `route({ permission: "code.edit" })`): `GET /api/admin/code/files`, `POST .../read`, `POST .../preview`, `POST .../save`, `GET .../versions?path=`, `POST .../rollback`.

## Backups

- Made by the server: `ADMIN_DATA_DIR/backups/<YYYYMMDD-HHMMSS>/` with `app.db` (`VACUUM INTO`, bound parameter works on this Node), a copy of `ADMIN_DATA_DIR/uploads/` (regular files only, symlinks skipped) and `meta.json`. Folders 0700, files 0600. Not under `public/`, never served by a route.
- The client sends a backup **id**, never a name or a path. Names must match `^\d{8}-\d{6}(-pre-restore)?$`.
- Super admin only (role key checked) plus permission `backups.manage`. List, create (no password), download (password), delete (password, audited). Keeps the last 10 regular backups; pruning is audited. `-pre-restore` backups are removed only by hand.
- Download gives the **database file only**. There is no zip (zip-slip, no dependency). Uploads stay in the backup folder on the server.
- Routes: `GET/POST /api/admin/backups`, `POST /api/admin/backups/[id]/download`, `DELETE /api/admin/backups/[id]`.
- Folders found on disk but missing from the table (such as the pre-restore backup the CLI makes) are added to the list on the next load.

## Restore: command line only, server stopped

```
node scripts/restore-db.mjs 20261223-101500 --check                    # only looks
node scripts/restore-db.mjs 20261223-101500 --confirm-server-stopped   # restores
```

Order: copy the backup to a temp file, `PRAGMA integrity_check` = ok, only migrations this build knows, at least one active super admin; then a pre-restore backup of the current data; swap the DB file; replace `uploads/` with the backup copy; delete **all** sessions; write an audit row. A failed check changes nothing. There is no restore button on purpose: the running server holds the DB open. The script cannot tell whether the server is stopped, so the flag is your promise.

## Files added

`db/migrations/005_code_backup.sql` (tables `code_file_versions`, `backups`; permissions `code.edit`, `backups.manage`, granted to nobody), `src/lib/server/code/{core.mjs,service.ts}`, `src/lib/server/backup/{core.mjs,service.ts}`, `src/app/api/admin/code/**`, `src/app/api/admin/backups/**`, `src/app/admin/(panel)/code/{page.tsx,code-editor.tsx,code.css}`, `src/app/admin/(panel)/backups/{page.tsx,backups-manager.tsx}`, `scripts/restore-db.mjs`, `scripts/restore-file.mjs`, `scripts/tests/d.mjs`, this file.

`ADMIN_CODE_ROOT` (optional env) points the editor at another folder. The tests use it with a temp fixture. Leave it unset normally.

## For the integrator

- **Nav flip** in `src/lib/admin/nav.ts`: `code` and `backups` from `status: "planned"` to `"live"`.
- `scripts/unit-test.mjs` line 20 asserts `applied.join() === "001_core.sql"`. It fails as soon as any later migration exists (002 to 005). Change it to check that `001_core.sql` is first, or compare with the files in `db/migrations`.
- Everything else (unit tests, `admin:check`, tsc, build) passes with this branch.

## Tests

`node scripts/tests/d.mjs` runs on temp folders and needs no server (path rules, fixture reads and writes, symlink and hard-link rejection, backup, CLI restore with refusals). With `ADMIN_DATA_DIR` and `BASE` set it adds the HTTP side: 401 for anonymous, 403 for viewer, editor and a custom role holding the permissions, and backup flows. With `ADMIN_CODE_ROOT=<temp fixture>` on both the `next dev` server (`ADMIN_CODE_EDITOR=1`) and the test, it also runs the editor flow. `admin:test` runs it as part of the set; against a production server the editor part reports "off" and the rest still runs.

## Not covered

- The two admin pages (`/admin/code`, `/admin/backups`) compile and their APIs are tested; they were not opened in a browser or checked at 390 px.
- Running backups on a deployed host (Vercel keeps no files) is not supported.
