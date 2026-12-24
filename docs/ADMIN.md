# Admin guide

For the site owner. Short steps, plain words. Technical detail is in `docs/cms-contract.md` and `docs/parts/*.md`.

## 1. What it is

An admin panel at `/admin` for the AI GreenTick site. You can edit page text, menus, the footer, SEO and settings, read form leads, upload images, and make backups.

- **It runs on your computer only.** Nothing is online yet. See section 11.
- If you save nothing, the site looks exactly as before. The admin only changes what you publish.
- The data is one SQLite file plus an uploads folder. By default both are in the `data/` folder of the project. Set `ADMIN_DATA_DIR` to use another folder.

## 2. Requirements

- Node 26. On this computer: `/Users/apple/.local/node-v26.14.0-darwin-arm64/bin` (it is not on PATH by default).
- Nothing to install. The admin uses Node's built-in SQLite and adds no packages.

To use Node in a terminal:

```
export PATH=/Users/apple/.local/node-v26.14.0-darwin-arm64/bin:$PATH
```

## 3. First run

### Settings (environment variables)

Put them in `.env.local` in the project folder, or set them in the shell. Never commit that file. Never share the values.

| Name | Needed | What it does |
|---|---|---|
| `ADMIN_SECRET` | Yes | Signs tokens (32 characters or more). `npm run admin:create` makes one in `.env.local` if it is missing. |
| `ADMIN_DATA_DIR` | No | Folder for the database, uploads and backups. Default: `data/` in the project. |
| `ADMIN_TRUST_PROXY` | No | Set to `1` only behind a proxy you control. Then the real visitor address is used for login limits. |
| `ADMIN_CODE_EDITOR` | No | Set to `1` to allow the code editor (section 8). |
| `ADMIN_CODE_ROOT` | No | Points the code editor at another folder. Used by tests. Leave unset. |
| `ADMIN_INSECURE_COOKIES` | No | Set to `1` to allow login over plain http with `next start` on your own computer. |
| `FORMS_HOURLY_CAP` | No | Most stored posts per hour for each form. Default 120. |
| `ADMIN_MIGRATIONS_DIR` | No | Tests only. Leave unset. |
| `ADMIN_EMAIL`, `ADMIN_NAME`, `ADMIN_PASSWORD` | No | Optional inputs for `admin:create`, so it does not ask. |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Site settings that existed before the admin. The WhatsApp number here is only the fallback when Settings has none. |
| `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `LEAD_FROM` | No | Lead email alerts (section 6). All three must be set. `LEAD_NOTIFY_TO` is one address or a comma list. `LEAD_FROM` looks like `AI GreenTick <leads@yourdomain.com>` and its domain must be verified in Resend. With any of the three missing, no mail is sent (log only). |
| `DATABASE_URL` | Yes | PostgreSQL address (see `docs/DATABASE.md`). |
| `API_RATE_PUBLIC_PER_MIN`, `API_RATE_USER_PER_MIN` | No | Requests per minute per visitor address on public routes (default 120) and per signed-in user (default 600). See `docs/SECURITY.md`. |
| `BACKUP_DIR`, `BACKUP_RETENTION_COUNT`, `BACKUP_RETENTION_DAYS`, `BACKUP_OFFSITE_TARGET` | No | Backup scripts. See `docs/BACKUP_RESTORE.md`. |
| `NEXT_DIST_DIR` | No | Build folder name. Use a different one per build when two builds could overlap. |

### Make the first super admin

Only the command line can make the first one. It asks for email, name and a hidden password:

```
npm run admin:create
```

For a random password (written to a file in `data/`, mode 0600, never printed):

```
npm run admin:create -- --random --email you@example.com
```

Open that file once, copy the password, then delete the file.

### Start the site

Development (needed for the code editor):

```
npm run dev
```

Production style, on your computer:

```
npm run build
npm run start
```

Open [http://localhost:3000/admin](http://localhost:3000/admin) and sign in. (With `next start` over http, set `ADMIN_INSECURE_COOKIES=1`.)

## 4. Roles and users

| Role | Can do |
|---|---|
| Super admin | Everything, including users, roles, settings, the code editor and backups. |
| Editor | Edit, publish and roll back content. Menus, SEO, media (upload, edit, delete). Read the forms inbox. |
| Viewer | Read content and preview drafts. Cannot change anything. |

- **Users** page: add a user, pick a role, disable a user, reset a password. Each of these asks for your own password again.
- **Roles** page: the three built-in roles cannot be edited. Make a custom role by ticking permissions.
- The last active super admin cannot be disabled or demoted.
- New passwords need to be strong. Five wrong tries lock the account for 15 minutes.
- Every change is written to the **Audit log**. Rows cannot be edited or deleted.

## 5. Editing the site

### Sections (page text)

1. Open **Content** or **Pages**. Pick a page, then a section.
2. Change the fields. Click **Save draft**. The public site does not change yet.
3. Click **Preview**. The home page opens in a new tab with your drafts. Use "Exit preview" in the bar at the bottom. Only signed-in users see drafts.
4. Click **Publish**. The public page updates.
5. To go back: open **Versions** and choose **Roll back**. It makes a new version. Nothing is lost.
6. **Delete** removes the stored section. The site shows its built-in text again. The history stays.

A field left empty is not allowed for most text. Images are a path or an https link.

### Menus and footer

**Menus** edits the `header` and `footer` menus. If nothing is saved, the site uses its built-in menu. Links can be `/page`, `#anchor`, `https://`, `mailto:` or `tel:`. Icons and banners of the built-in dropdowns are kept.

### SEO

**SEO** sets title, description, canonical link and share image per page. An empty field keeps the built-in value.

### Settings

**Settings** holds the sign-up URL, WhatsApp number and message, emails, phone, address and hours. The sign-up URL feeds the header and footer buttons. The WhatsApp number and message feed the floating WhatsApp button (the number is digits with country code, for example `919876543210`; with no number at all the button opens `/contact`). The emails, phone, address and hours show on the Contact page. The sign-up URL in page bodies is not connected yet (section 12).

**Analytics and tracking** (second card on the same screen, super admin only): Google Analytics 4 ID (`G-...`), Search Console code (the bare code or the whole meta tag), Microsoft Clarity ID, Meta Pixel ID, Google Ads conversion ID (`AW-...`) and label. All empty = the site loads nothing and shows no cookie notice. A tool loads only when its ID is set and the visitor pressed Accept (or ticked its box in Settings). Search Console's meta tag shows whenever the code is set. The choice is the first-party cookie `ais_consent` (`a1m0` = analytics yes, ads no; 180 days). Consent Mode v2 starts with all four signals denied. To let visitors change their choice later, add a footer link in Menus with the address `#cookie-settings`. Leads send GA4 `generate_lead`, Meta `Lead` and the Ads conversion; clicks on WhatsApp and Book a Demo links send `whatsapp_click` / `book_demo_click` (GA4) and `Contact` / `Schedule` (Meta). With tags set, a `<meta>` Content-Security-Policy limits scripts and connections to the hosts of the tags in use. Every public page also carries Organization and WebSite JSON-LD (address from `NEXT_PUBLIC_SITE_URL`), breadcrumbs on inner pages, FAQPage where the shared FAQ shows, and Article on blog posts.

## 6. Forms inbox

- The Contact and Book a Demo forms save to **Form data** (`/admin/forms`). Open a lead to read it and set its status. Delete needs the manage permission.
- The dashboard shows how many are unread.
- **CSV export** needs its own permission. Each download is written to the audit log. Cells that start with `=`, `+`, `-` or `@` get a leading `'` so spreadsheets do not run them. The one exception is the phone column: a normal number like `+91 98765 43210` is left as it is.
- **Email alert (outbox).** The lead and its alert email are saved together, in one database transaction (table `mail_outbox`). The visitor gets the "received" answer first; then the server tries to send. A failed send waits and tries again: 1, 2, 4, 8 ... minutes, at most 6 hours apart, 8 tries in all. Then the row is marked `dead`. A background sweep runs every minute, so mails left from a restart still go out. The lead's `mail_status` becomes `sent` or `failed` (`none` = not tried). Errors are logged without addresses or keys. Sender: Resend through its HTTP API (built-in `fetch`, no package), on when `RESEND_API_KEY`, `LEAD_NOTIFY_TO` and `LEAD_FROM` are all set. Without them nothing is queued (log line only). There is no screen for it yet, and no WhatsApp alerts.
- **SMTP: not built.** It would need the `nodemailer` package, which was not added. Pending.
- Code: `src/lib/server/mail.ts` (Resend, log only, and a fake sender for tests), `src/lib/server/outbox.ts` (queue, retry, worker). Tests: `scripts/tests/outbox.mjs`, with a fake sender and a stubbed `fetch`; no real email is sent.
- Leads hold personal data. They are never deleted automatically. Delete by hand when no longer needed.
- Spam guard: a hidden field, a minimum fill time, a cap per form per hour, and 3 posts per email per hour.

## 7. Media

Open **Media**. Upload a picture, add alt text, delete one you do not use.

- Allowed: PNG, JPEG, WebP, GIF. The type is read from the file bytes, not from its name.
- Largest file: 5 MB. Largest size: 8000 px a side and 40 megapixels.
- SVG, text, and files with extra data glued on are refused.
- A picture still used by a section, an SEO share image, a menu or a setting cannot be deleted. Old versions of a section are not checked.
- Files are saved through `src/lib/server/storage.ts`. Today that is `ADMIN_DATA_DIR/uploads/`. They are shown at `/media/<id>.<ext>`. The storage has four calls (put, get, delete, list). A hosted store such as Vercel Blob is one more class in that file; the media store and the `/media` route do not change.
- In a section's image field you can also pick one of the existing site images.
- **Hidden data is removed on upload.** For JPEG the Exif (camera, GPS location), XMP, Photoshop and comment blocks are cut out. For PNG the eXIf, text and time chunks. For WebP the EXIF and XMP chunks. The picture itself is not changed. GIF files are kept as they are (they have no Exif). Pictures uploaded before this change keep their data.

## 8. Code editor

Off by default. It edits site files on disk, so it is as strong as the person using it.

It is on only when all of these are true:

1. `ADMIN_CODE_EDITOR=1`.
2. The site runs with `npm run dev`.
3. `VERCEL` is not set.
4. The address in the browser is `localhost` or `127.0.0.1`.
5. You are a super admin.

Guards:

- Your password is asked on every read, preview, save and rollback.
- Only existing files in `src/components`, `src/content` and `src/app/**/page.tsx`, ending in `.tsx .ts .css .json`. Server, admin, API, scripts, config and secret files are blocked.
- Files up to 200 KB. A save with a syntax error is refused.
- Each save keeps the old text as a version. Every change is audited (path and hashes only).

**The honest limit:** this is not a sandbox against a super admin. A super admin who saves a `.tsx` file can run code on the computer. The guards stop mistakes and a stolen low-level account. **Never turn it on for a deployed site.**

If a bad edit breaks the site:

```
node scripts/restore-file.mjs src/components/foo.tsx
node scripts/restore-file.mjs src/components/foo.tsx 12
```

The first line lists versions. The second writes version 12 back.

## 9. Backups and restore

**Backups** page (super admin):

1. **Create backup**. It saves the database and a copy of the uploads in `ADMIN_DATA_DIR/backups/<date-time>/`.
2. **Download** gives the database file only (asks your password).
3. **Delete** asks your password. The last 10 backups are kept.

Backups hold password hashes and lead data. Treat them like a secret.

Restore is from the command line only, with the server stopped:

1. Stop the site.
2. Look first (changes nothing):
   ```
   node scripts/restore-db.mjs 20261223-101500 --check
   ```
3. Restore:
   ```
   node scripts/restore-db.mjs 20261223-101500 --confirm-server-stopped
   ```
4. Start the site and sign in again. All sessions are cleared.

The script makes a `-pre-restore` backup of the current data first, so you can undo a restore. A failed check changes nothing.

For scheduled backups from the command line (database dump plus uploads archive, retention, verify, restore into a new database), see `docs/BACKUP_RESTORE.md`.

Settings are checked when the server starts. In production a wrong one stops the start, with a message that names it. See `docs/SECURITY.md`.

## 10. Tests and checks

Run from the project folder, with Node on PATH. Use a temporary data folder so no real data is touched.

| Command | What it checks |
|---|---|
| `npx tsc --noEmit` | Types |
| `node scripts/unit-test.mjs` | Migrations, audit rules, validators |
| `ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/prodc.mjs` | Hidden-data strip, storage, lead mail (stubbed, no network), CSV phone, in-use scan |
| `node scripts/check-handlers.mjs` | Every admin route has a permission check |
| `DATABASE_URL=<test db> node scripts/tests/outbox.mjs` | Lead email queue, retry, backoff, fake sender (no network) |
| `DATABASE_URL=<test db> node scripts/tests/backup.mjs` | Backup, verify, restore into a separate new database, retention, damaged backups |
| `node scripts/tests/sec.mjs` (add `BASE=` for the HTTP part) | Start-up settings check, query checks, rate limit, sign out everywhere, own password change |
| `ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/<part>.mjs` | One part: `b1`, `b2a`, `b2b`, `c`, `d` run offline. `a` starts its own `next dev`. |
| `npm run admin:test` | Full test against a running `next start` (it makes its own test users) |
| `NEXT_DIST_DIR=.next-check ADMIN_DATA_DIR=$(mktemp -d) npx next build` | Build. All public pages should be static. |

Build output folders and the `tsconfig.json` lines a build adds should not be committed.

## 11. What a deploy would need

Nothing here is done. The admin works on one computer with local files. A site host such as Vercel keeps no files between requests, so a deploy needs:

1. A hosted database in place of the local SQLite file. (Not built. The database code is still the local file.)
2. File storage for uploads and backups. The upload code already goes through `storage.ts`, so this is one new class there. Backups still copy the local `uploads/` folder and need their own change.
3. Email for form leads: built (Resend, section 6). It needs an account, a verified sending domain and the three variables.
4. A proxy setting (`ADMIN_TRUST_PROXY=1`) if you want login limits per visitor address.
5. A decision on the code editor: keep it off.

## 12. Still pending

- The sign-up URL appears in 17 places in page code. Those do not read Settings yet.
- Pages wired to the admin (15, as grouped in the Pages screen): Main: Home, About, Pricing, Contact, Book a Demo. Product: WhatsApp API, Campaigns, Chatbot, Inbox. Industries: E-commerce, Education, Healthcare, Restaurants, Agencies. Company: Team. Blog posts and Case studies have their own screens (last section). Internal pages (brand kit, brochure, carousel, error) are not wired.
- Composite pictures (feature card visuals, challenge mock pictures, the demo tabs, integration hub) are not editable.
- Uploaded pictures lose their Exif/GPS data (section 7). Pictures uploaded before that keep it.
- Contact and Book a Demo form labels and option lists are in code.
- Four internal pages keep fixed SEO text (brand kit, brochure, carousel, error).
- Open lows from QA-1:
  - Login lockout is per email. Five wrong tries lock that email, even for the right password, so anyone can lock out a known admin address. Other users are not affected.
  - A code save with a bad body returns 400 before the "editor is off" 403. No harm found.
- Review items still open: M2 (login limit per address is off without `ADMIN_TRUST_PROXY`, and a known email can be locked by 5 wrong tries), L2 (audit rows for failed logins have no cap), L3 (writes need an Origin header), L5 (login has no CSRF token), L6 (a user can disable themselves), L7 (audit mask is a name pattern). Details: `qa-reports/admin/rewrite-review.md` and `foundation-fixes.md` in the Kiro workspace.
- Not tested yet: publish then reload on a running server, the admin screens in a browser or on a phone, and `scripts/tests/a.mjs`.
- More notes per part: `docs/parts/a.md`, `b1.md`, `b2a.md`, `b2b.md`, `c.md`, `d.md`.

## Blog and case studies

Write, edit, publish and remove blog posts and case studies. Screens: `/admin/blog` and `/admin/case-studies` (list with search and Live / Drafts / Trash filters, then New, Edit).

- **Write.** Title, address (made from the title), main picture (from the picture library), short summary, then the main text built from blocks: paragraph, heading, small heading, bullet list, numbered list, picture, quote. Inside a paragraph, Bold, Italic and Link buttons. Case studies also have customer name, industry and a one-line result. Search title and description are optional.
- **Draft and publish.** Save draft changes nothing on the site. Publish makes the text live and keeps a numbered version. "History and undo" lists versions; "Go back to this" puts an old version live as a new version. "More" has "Take it off the site" (the draft is kept) and "Move to the trash". Preview opens the real page in preview mode (needs a saved draft).
- **Trash.** Delete only moves a post to the trash. Restore it from the Trash filter. Its address becomes free while it is in the trash, so a restore can be refused if another post took the address.
- **Public pages.** `/blog` and `/blog/<address>`, `/case-studies` and `/case-studies/<address>`. With no published post, `/blog` shows "New articles are coming soon." as before. `/case-details` is the old sample page and is not changed. Publish, unpublish, rollback, trash and restore refresh these pages at once (cache tag `posts`).
- **Who can do what.** Everyone with `content.read` (viewer too) can read. `posts.edit` (create, save draft), `posts.publish` (publish, unpublish, go back), `posts.delete` (trash, restore) go to editor and super admin through migration `007_posts.sql`.
- **Safe text.** The body is stored as blocks, never as HTML. Marks are drawn as page elements, and a link with an unsafe address (for example `javascript:`) shows as plain text.
- **API.** `/api/admin/posts` (GET list, POST create), `/api/admin/posts/<id>` (GET, PUT draft, DELETE to trash), and `/publish`, `/unpublish`, `/rollback`, `/restore`, `/versions` under it. Every change is in the audit log.
- **Menu.** Add "Blog posts" (`/admin/blog`) and "Case studies" (`/admin/case-studies`) to `src/lib/admin/nav.ts` and the sidebar groups in `shell.tsx`.
- **Tests.** `node scripts/tests/posts.mjs` (unit), and with a server on a temp data dir: `ADMIN_DATA_DIR=<dir> BASE=http://localhost:<port> node scripts/tests/posts.mjs`.
- **Limits.** No sitemap exists in the site yet, so posts are not listed in one. Admin list search looks at the newest 1000 posts.

## Leads and Campaigns

- **Leads** (`/admin/forms`). Stages: New, Contacted, Demo booked, Won, Lost, Spam (stored in `form_submissions.status`). Old `read` became New and `handled` became Contacted in migration `20261224000004_leads`. Each lead has an owner (an active user), notes, a follow-up day, a deal value in whole rupees. Filters: stage, owner, campaign, form, days, search. The spreadsheet follows the filters and has the new columns plus first and last visit (utm, gclid, fbclid, landing page, referrer).
- **Who can do what.** Viewer: read leads (`forms.read`) and the report (`campaigns.read`). Editor: also `leads.edit` (stage, owner, notes, follow-up, value) and `campaigns.edit` (ad spend). Delete a lead needs `forms.manage`, the spreadsheet `forms.export` (super admin). Every lead change is audited as `leads.update` (notes: only their length) and every spend change as `campaigns.spend`.
- **Where a lead came from.** The public site writes two first-party cookies, `ais_ft` (first visit) and `ais_lt` (latest visit with a campaign or an outside referrer), for 90 days (`src/components/site/lead-tracker.tsx`). No third-party script. The form route reads them, cuts and checks them, and saves them with the lead. Credit rule: the last visit if it had a campaign or ad click id, else the first visit if it did, else the last visit's referrer, else "direct". A bare `gclid` counts as source google, `fbclid` as facebook. Campaign and source are stored in lower case. Link the ad with `?utm_source=...&utm_campaign=...`.
- **Clicks.** Clicks on WhatsApp, sign-up, Book a Demo, Talk to Sales, phone and email links are posted to `POST /api/track/click` and stored in `click_events` (kind, page, campaign, source, time). No address, agent or visitor id. The rate-limit counter key is an HMAC of the address (16 hex characters); limit `CLICK_RATE_PER_MIN` (default 300; without `ADMIN_TRUST_PROXY` all visitors share one address). Limit: links are recognised by address and button words (`src/lib/site/click-kind.ts`).
- **Campaigns** (`/admin/campaigns`). Per campaign and source for a day range (default 30 days): clicks, leads (spam left out), won, value of won leads, ad spend, cost per lead, return (value / spend). Spend is typed per campaign, source and month; a part of a month counts as the whole month. Leads and value are counted on the day the lead arrived, not the day it was won.
- Tests: `scripts/tests/leads.mjs` (runs inside `npm run admin:test`; set `CLICK_RATE_PER_MIN` low on the server for the limit check).
