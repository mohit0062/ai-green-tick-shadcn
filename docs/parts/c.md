# Part C: media

Files live at `ADMIN_DATA_DIR/uploads/<id>.<ext>` (dir mode 700, files 600), never under `public/`. Public URL: `/media/<id>.<ext>`. `<id>` is 16 hex characters made by the server. `<ext>` is `png`, `jpg`, `webp` or `gif`, taken from the file bytes.

## What is in this branch

| Area | Files |
|---|---|
| Migration | `db/migrations/004_media.sql`: table `media`, keys `media.read`, `media.upload`, `media.delete`, all three to `editor` |
| Server | `src/lib/server/media/sniff.ts` (type and size from bytes), `upload.ts` (capped stream read), `store.ts` (files, rows, audit, usage scan) |
| API | `GET/POST /api/admin/media`, `GET/PATCH/DELETE /api/admin/media/[id]`, `GET /api/admin/media/site-images` |
| Public | `src/app/media/[...path]/route.ts` |
| Admin UI | `/admin/media` page, `media-library.tsx`, `media-picker.tsx`, `media-client.ts`, `media.css`, `image-field.tsx` (replaces the stub) |
| Tests | `scripts/tests/c.mjs` |

## Upload

`POST /api/admin/media` goes through `route({ permission: "media.upload" })` with no body schema, so `route()` does the Origin check, session, permission and the `x-csrf-token` header check, and leaves the body alone. `http.ts` is not changed.

The body is the raw file (not multipart). The display name comes in `x-file-name` (URL-encoded); it is stored for display only and never used as a path.

1. Declared `content-length` over 5 MB gives 413 at once. Streaming stops at 5 MB when there is no length.
2. Magic bytes pick the type: PNG, JPEG, WebP, GIF. SVG and everything else gives 400. The request `Content-Type` and the file name are ignored.
3. Width and height come from the header. Over 8000 px a side or over 40 million pixels gives 400.
4. The file must end where the format says it ends. Bytes after PNG `IEND`, JPEG `EOI`, the GIF trailer or the WebP RIFF length are refused (stops a picture with a zip or script glued on). Text such as `<script`, `<svg`, `<html`, `<iframe`, `<?php`, `javascript:` anywhere in the bytes is refused.
5. The file is written with `wx` (never overwrites), then the row and an audit row in one transaction. If the row fails the file is removed.

## Serve

`/media/<id>.<ext>`: strict name pattern (no path can be built), the bytes are read and sniffed again, and the sniffed type is sent with `X-Content-Type-Options: nosniff` and `Content-Security-Policy: default-src 'none'`. Cache is `public, max-age=86400`. Anything else gives 404.

## Library and picker

- `/admin/media` (needs `media.read`): list, alt text (needs `media.upload`), delete (needs `media.delete`). Delete gives 409 and the button is off while a section's draft or published JSON contains the image URL. Old versions in `section_versions` are not scanned.
- `ImageField` keeps the plain path string. Its picker has two tabs: Uploaded (the DB) and Site images (`src/lib/image-manifest.json`, which `scripts/gen-image-manifest.py` makes from `public/assets`; 375 files today). Picking a site image or uploading inside the picker sets the path.

## Limits (shortcut notes)

- No image library is installed, so EXIF (including GPS) is not removed and pixels are not decoded. Dimensions come from the first frame header. Animated files are not checked per frame.
- Usage scan is a text search for the URL in section JSON. A URL typed in a different form is not found. The page runs one query per image (at most 1000 listed).
- Media rows are not removed by a backup restore; D copies the whole `uploads` folder.

## For the integrator

1. `nav.ts`: flip `media` from `status: "planned"` to `"live"`.
2. `scripts/unit-test.mjs` line 18 asserts `applied.join() === "001_core.sql"`. It fails as soon as any part adds a migration (it fails on this branch only because of `004_media.sql`). Change it to check that `001_core.sql` is first.
3. `scripts/admin-test.mjs` runs `scripts/tests/c.mjs` as its own process. Without a server at `BASE` the HTTP part of `c.mjs` prints SKIP and the sniffer checks still run.

## Tests

`ADMIN_DATA_DIR=<dir> node scripts/tests/c.mjs` runs 21 sniffer checks. With a server at `BASE` (default `http://localhost:3203`) using the same `ADMIN_DATA_DIR`, it adds 45 HTTP checks: 401 and 403 for every route, CSRF and Origin, SVG, text, polyglots, 9000 px, 49 MP, over 5 MB, wrong extension, path tricks, alt, delete blocked by a section, delete, 404 after delete. Run on `next start` of the production build: 66 passed, 0 failed.
