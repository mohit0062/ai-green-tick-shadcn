# CMS contract (round 2)

Owner: integrator. Each part writes its own notes in `docs/parts/<part>.md`.
Rule: one owner per file. A file with no builder owner is frozen in round 2; change it through the integrator. Prefer new files over edits.

## Ownership

| File or folder | Owner | Notes |
|---|---|---|
| `db/migrations/002_forms.sql` | A | Table `form_submissions`; permissions `forms.read`, `forms.manage`, `forms.export`; `forms.read` to editor |
| `db/migrations/003_site_content.sql` | B1 | Settings, menus, SEO overrides; permissions `settings.read`, `settings.manage`, `menus.manage`, `seo.manage`; editor gets `menus.manage`, `seo.manage` |
| `db/migrations/004_media.sql` | C | Table `media`; permissions `media.read`, `media.upload`, `media.delete`; editor gets all three |
| `db/migrations/005_code_backup.sql` | D | Tables `code_file_versions`, `backups`; permissions `code.edit`, `backups.manage`; granted to nobody (super_admin only) |
| `db/migrations/006_*.sql` | Integrator | Spare. B2 sections need no tables (they use `sections`) |
| `src/lib/admin/nav.ts` | Integrator | Permissions set in P0. Builders list the `status` flip in their report; the integrator applies it |
| `src/cms/registry/index.ts`, `home.ts` | B2a | |
| `src/cms/registry/pages.ts` | Integrator | Only spreads the per-page files |
| `src/cms/registry/pages/<page>.ts` | B2 (by page list) | Each B2 worker gets a disjoint page list |
| `src/cms/sections/*` | B2 (own files only) | One file per section |
| `src/lib/cms/schema.ts` | B1 | Only B1 adds field types. C and D must not |
| `src/lib/validate.ts` | Frozen | Part validators go in the part's own file |
| `src/components/admin/section-editor.tsx` | B1 | Field renderers for new types |
| `src/components/admin/image-field.tsx`, `media-picker.tsx` | C | C replaces the P0 stub. B only consumes it |
| `src/app/layout.tsx`, `site-header.tsx`, `site-footer.tsx`, `site-shell.tsx`, `src/content/navigation.ts` | B1 | |
| `src/lib/cms/settings.ts`, `seo.ts` | B1 | Keep signatures |
| `metadata` / `generateMetadata` in page files | B1 | B2 must not touch the metadata export |
| Page files, content components | B2 | Not form components |
| `src/components/forms/*`, `src/components/pages/demo-booking-form.tsx` | A | No page file. B2 must not wire `contact.form` or `bookademo.form` |
| `src/app/api/forms/**`, `src/lib/server/forms/**`, `src/app/admin/(panel)/forms/**`, `src/app/api/admin/forms/**` | A | |
| `src/app/api/admin/{content,pages,menus,seo,settings}/**`, `src/app/admin/(panel)/{content,pages,menus,seo,settings}/**` | B1 | |
| `src/app/media/[...path]/route.ts`, `src/lib/server/media/**`, `src/app/api/admin/media/**`, `src/app/admin/(panel)/media/**` | C | |
| `src/app/api/admin/{code,backups}/**`, `src/app/admin/(panel)/{code,backups}/**`, `src/lib/server/code/**`, `src/lib/server/backup/**`, `scripts/restore-db.mjs`, `scripts/restore-file.mjs` | D | |
| `src/components/admin/admin.css`, `shell.tsx`, `src/app/admin/layout.tsx`, `(panel)/layout.tsx` | Frozen | Each part ships its own CSS file imported by its page |
| `src/lib/server/{http,auth,audit,db,users,roles,env}.ts`, `core/*`, `store/*` | Frozen | If `route()` cannot do something, report it; the integrator decides |
| `package.json`, lockfile, `next.config.ts`, `.gitignore`, `tsconfig.json` | Integrator | No new dependencies |
| `scripts/tests/<part>.mjs` | Each part | `npm run admin:test` runs every file here as its own process |

New permission keys are added by the migration of the part that uses them. That part's admin pages check those keys, not `roles.manage`.

## Migration numbers

001 core (done). 002 forms (A). 003 site content (B1). 004 media (C). 005 code and backup (D). 006 spare (integrator). The runner sorts by file name and is idempotent, so merge order does not matter.

## Menu JSON shape (B1 stores it, header and footer read it)

```json
{
  "items": [
    {
      "label": "Product",
      "href": "/product/whatsapp-api",
      "children": [{ "label": "Chatbot", "href": "/product/chatbot" }]
    }
  ]
}
```

- Menus are stored by name: `header`, `footer`. Each is one JSON document of the shape above.
- `label`: text, 1 to 60 characters. `href`: `/path`, `#anchor`, `https://`, `http://`, `mailto:` or `tel:` (same rule as `link` fields). `children` is optional, one level only.
- Maximum 30 top-level items, 20 children each.
- With no row in the DB, the site uses `src/content/navigation.ts` as it is today.

## Uploads folder contract

Files live at `ADMIN_DATA_DIR/uploads/<id>.<ext>`. `<id>` is the server-made media id. `<ext>` comes from the sniffed file type, never from the file name. Public URL: `/media/<id>.<ext>`. Part C writes and serves them. Part D copies the whole folder into a backup and does not import C code. The field value in a section stays a plain path string.

## Build-lock rule

No two full builds at the same time on this machine. Use an atomic directory lock, own dist dir and own data dir:

```
until mkdir /tmp/ais-build.lock 2>/dev/null; do sleep 10; done
NEXT_DIST_DIR=.next-<part> ADMIN_DATA_DIR=$(mktemp -d) npx next build
rmdir /tmp/ais-build.lock
```

While working, use `npx tsc --noEmit`, `npm run admin:check`, `node scripts/unit-test.mjs` and the part's own `scripts/tests/<part>.mjs`. At most one `next dev` or `next start` and one Chromium at a time, on ports 3101 to 3104 chosen per part.

## Round 2 B2 scope

Home, Pricing, Contact, Book a Demo, About. The other 15 pages stay with empty registry files and are queued for a later round. Rules for B2:

1. Empty DB gives the same rendered text, images and links as `095f5d3`. Prove it with a text dump and screenshots at 1440 and 390 px.
2. No CSS edits.
3. Do not wire `contact.form` or `bookademo.form` (part A).
4. Do not touch `metadata` exports (part B1).
