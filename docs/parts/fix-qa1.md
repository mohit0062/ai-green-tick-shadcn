# fix-qa1 (QA-1 Medium findings)

## 1. Media delete scan
- New `src/lib/server/media/usage.mjs`: `findMediaUsage(db, url)` searches section JSON (draft and published), `seo_overrides.og_image`, `site_menus.json` and `site_settings.value_json`.
- `mediaUsage()` in `src/lib/server/media/store.ts` calls it. A match still gives 409. The message lists names such as `SEO /about`, `menu header`, `setting address`.
- Old section versions are still not counted.
- Tests: `scripts/tests/c.mjs` ("in-use scan", in-memory DB, offline).

## 2. Settings reach the site
- `src/components/layout/whatsapp-button.tsx` is now an async server component. It reads `whatsappNumber` and `whatsappMessage` with `getSetting`. Defaults come from `defaultSettings()` (env number, today's message). No number still opens `/contact`.
- `src/app/contact/page.tsx` reads `contactEmail`, `salesEmail`, `phone`, `address`, `hours`.
  - A built-in email line is replaced by the setting; an empty email hides that line. An email edited in the section editor is left alone (section wins).
  - Phone, address and hours show as extra "Phone", "Address", "Hours" items only when set (Phone links to `tel:`).
- No field was hidden in `/admin/settings`: all are wired.
- Pages stay static; `getSetting` carries the `site-content` tag, so saving settings refreshes them.
- Tests: `scripts/tests/b1.mjs` ("settings reach the site", source and default checks, offline).
