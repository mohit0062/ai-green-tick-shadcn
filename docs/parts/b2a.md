# Part B2a: Home and About sections

Branch `admin-part-b2a`, base `5a40b2d` (B1). No push, no deploy.

## What was built

Every content section of `/` and `/about` is now a section file in `src/cms/sections/` with a schema and defaults equal to today's text, links and images. The component reads it with `getSection`. With an empty DB the page is the same as before.

Registered in `src/cms/registry/home.ts` (16 sections) and `src/cms/registry/pages/about.ts` (4).

| Key | Component | Editable | Stays in code |
|---|---|---|---|
| `home.hero` | `hero-section.tsx` | (already wired by foundation) | laurel images |
| `home.dashboard` | `dashboard-section.tsx` (client, prop) | tab label, tab icon, screenshot | auto-rotate, frame shapes |
| `home.brands` | `brand-section.tsx` | heading (3 parts), 2 logo rows (name, colour, style, image, size) | marquee |
| `home.challenge` | `solution-section.tsx` | eyebrow, title, lead, 4 problems (title, text), closing line | the 4 mock pictures (by position), `PROBLEM n` label |
| `home.features` | `feature-section.tsx` | eyebrow, title, lead, 9 cards (title, text, link label, target), "Also explore" links, bottom button | all card pictures and shapes (by position), `01` to `09` numbers |
| `home.security` | `security-section.tsx` | title, big number, tag | globe video, logo strip, floating shapes |
| `home.process` | `process-section.tsx` (client, prop) | eyebrow, title, lead, steps (title, text, picture, alt), note | step numbers, background |
| `home.industries` | `industry-section.tsx` (client, prop) | eyebrow, title, cards (title, text, link, photo, alt, button), bottom button | badge icons (by position, 6) |
| `home.journey` | `journey-section.tsx` (client, prop) | eyebrow, title, lead, stages (name, tag, text, picture, alt) | step numbers |
| `home.demo` | `demo-section.tsx` (client, prop) | eyebrow, title, lead only | the 6 animated tabs and their cards |
| `home.integrations` | `integrations-section.tsx` | title, 3 feature labels | hub diagram (pixel positions), icons |
| `home.stories` | `story-section.tsx` (client, prop) | title, cards (photo, logo, headline, link label) | links are `#!` today, no field |
| `home.pricing` | `pricing-section.tsx` | title, 2 paragraphs, 2 buttons (label, link), note (3 parts and link) | the 4 plan cards (shared list, B2b) |
| `home.faq` | `faq-section.tsx` + `faq-answer.tsx` | title, 2 side pictures, 10 questions and answers | accordion |
| `home.cta` | shared `CtaSection` | eyebrow, title, paragraphs, 2 buttons (label, link) | |
| `home.transactions` | `transaction-section.tsx` | label, 2 rows (name, avatar, colour, amount). Sample data, not real orders | marquee |
| `about.hero` | `about/page.tsx` | eyebrow, title before and after the round video, video path, poster, description | |
| `about.gallery` | `about/page.tsx` | 4 photos and alt text | |
| `about.mission` | `about/page.tsx` | eyebrow, title, picture, alt, 4 story paragraphs | |
| `about.faces` | `about/page.tsx` | title, shared alt text, 2 rows of photos | |

## How it is wired

- Server components call `getSection` themselves. Client components cannot, so `src/app/page.tsx` (now `async`) reads their sections with `Promise.all` and passes `content` as a prop. `/` stays static: `getSection` at build time returns defaults and records the `section:<key>` tag.
- `FaqSection` got three optional props (`title`, `image`, `chatImage`) with today's values as defaults. Other pages are unchanged. Answers use two markers: `**Yes.**` gives the highlighted span, `[pricing page](/pricing)` gives a link (safe targets only). `faq-answer.tsx` turns them into the same `<p>` as before.
- Rich text markers of `rich.tsx` were not used (they would change the markup).

## Files

New: 19 files in `src/cms/sections/` (`home-*.ts`, `about-*.ts`), `src/components/home/faq-answer.tsx`, `scripts/tests/b2a.mjs`, this file.
Changed: `src/cms/registry/home.ts`, `src/cms/registry/pages/about.ts`, `src/app/page.tsx`, `src/app/about/page.tsx`, and in `src/components/home/`: `brand`, `dashboard`, `demo`, `faq`, `feature`, `industry`, `integrations`, `journey`, `pricing`, `process`, `security`, `solution`, `story`, `transaction` sections.
Not touched: CSS, `metadata`/`generateMetadata`, header, footer, forms, `Hero`, pricing plan cards, Contact, Book a Demo, `src/lib/cms/*`, `nav.ts`.

## Checks (Node 26.14, in `/Users/apple/ais-admin-b2a`)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | exit 0 |
| `node scripts/check-handlers.mjs` | exit 0 (31 handlers, 15 panel pages) |
| `node scripts/unit-test.mjs` | 27 pass, 1 FAIL: `migration 001 applies` (needs the exact list of one migration; fails with any new migration, same as B1 reported). Integrator loosens it once. |
| `ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/b2a.mjs` | 110 pass, 0 fail. With `B2A_DIST=.next-b2a` after the build: 130 pass, 0 fail |
| `next build` (base `5a40b2d` in a separate worktree, and final tree; own dist, empty temp data dir, behind the lock) | both exit 0. Two builds only. tsconfig change reverted. Dist dirs and the base worktree removed |

`b2a.mjs` checks: 20 keys registered and no more, unique keys, each default passes the strict save schema, fields and default keys match, an empty or old stored value gives the defaults, a published field overrides only itself, spot checks of defaults, every key is read by a page, and (with `B2A_DIST`) the built `/` carries `section:home.*` for all 16 and `/about` carries `section:about.*` for all 4. That last part is how a publish or rollback (`revalidateTag`) reaches the page.

## Snapshot proof (flaw 2)

Prerendered `server/app/*.html` of base `5a40b2d` against the final build, empty temp DB, with the B1 compare script (visible text, `<a href>` list, `<img src>` list, title and meta tags, chunk URLs excluded).
Result: all 24 pages equal. `/` (text 13825 chars, 125 links, 240 images) and `/about` (1834, 34, 53) are equal.
Stronger check on top: raw HTML of `/about` is byte-equal after removing chunk URLs, scripts, generated ids and comment markers. For `/` the body markup is equal as well. The only difference is the set and order of `<link rel="preload" as="image">` hints in `<head>` (React orders hints by when each async section renders). Images and text are the same.

## Static result

Route table of base against final: identical. `/` and `/about` are still `○` (static), as are all other public routes.

## Not tested (said plainly)

- No running server: save, publish, then reload showing the change is not tested on `next start` or in a browser. Only the build tags and the merge logic are proven.
- No screenshots at 1440 and 390 px. The DOM is equal except for preload hints, so no visual change is expected, but it was not looked at.
- Admin editor screens for the new sections were not opened. Schemas pass the strict save schema; the generic editor renders them.
- Tab ids of the dashboard tabs changed from `campaigns` etc. to `0`..`3` in code. They do not appear in the HTML, but base-ui internals were not inspected.
- Limits: composite pictures (feature card visuals, challenge mock pictures, the 6 demo tabs with their cards, integration hub nodes) are not editable. Lists whose pictures or icons follow the position (features 9, challenge 4, integrations 3, industries 6 icons) should keep their count; extra items reuse icons or have no picture.
- `home.cta` primary link default is the literal sign-up URL (as the shared URL setting is not wired into the page by B1). Changing the `signupUrl` setting does not change this button until it is wired.
- Empty section text fields: the save schema requires at least 1 character for most text fields, so a section cannot be saved with a blank title.

## Nav flip

None. `content` is already live and lists these sections from the registry.
