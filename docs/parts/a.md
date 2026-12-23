# Part A: forms

Branch `admin-part-a`. Contact and Book a Demo post to real API routes and land in the `form_submissions` table. The admin inbox reads them.

## What was added

| Area | Files |
|---|---|
| Migration | `db/migrations/002_forms.sql` (table `form_submissions`; permissions `forms.read`, `forms.manage`, `forms.export`; editor gets `forms.read`, super_admin gets all three) |
| Server logic | `src/lib/server/forms/{schemas,guard,store,submit}.ts` |
| Public API | `POST /api/forms/contact`, `POST /api/forms/demo`, `GET /api/forms/token?form=` |
| Admin API | `GET /api/admin/forms`, `GET/PATCH/DELETE /api/admin/forms/[id]`, `GET /api/admin/forms/export` |
| Admin pages | `/admin/forms` (list, filters, CSV link), `/admin/forms/[id]` (view, status, delete) |
| Site forms | `src/components/forms/{contact-form,form-guard,admin-forms-actions}.tsx`, `src/components/pages/demo-booking-form.tsx` |
| Tests | `scripts/tests/a.mjs` (49 checks; starts its own `next dev` on port 3101) |

The form look is unchanged. Only the success text changed: it now says "received" and nothing more.

## Spam guard (no per-IP limit)

Without `ADMIN_TRUST_PROXY=1` every visitor has the address "local", so a per-IP limit would be one bucket for everyone. These guards are used instead:

1. Honeypot field `hp`. If it has text, the post gets the normal answer and nothing is stored.
2. Fill-time token `ft`, signed with `ADMIN_SECRET`. Valid 3 seconds to 6 hours after `GET /api/forms/token`.
3. Strict schema. Unknown keys are rejected, so the payload cannot carry extra keys. Text lengths are capped.
4. Per form, all visitors together: 120 stored posts per hour (env `FORMS_HOURLY_CAP`). Answer 429 after that.
5. Per email: 3 posts per form per hour. Stored as an HMAC, not as a second copy of the address.

The count and the insert run in one transaction. No audit row is written for a public post. A real per-IP limit needs `ADMIN_TRUST_PROXY=1` behind a proxy you control.

## Honest behaviour

- Success text says only that the message was received. Errors from the server (bad field, too fast, limit, server down) are shown as they are.
- Nobody is told by email. Leads wait in the inbox until someone opens `/admin/forms`. The owner still has to choose email or WhatsApp for alerts.
- `ADMIN_SECRET` must be set on the server, or the token route and the forms fail with a 500.
- The consent value is stored for Contact (the Subscribe box). Book a Demo has no consent box, so it stores 0. `created_at` is stored on every row.

## CSV export

`forms.export` only. Every download writes one audit row (count and filters, no personal data). A cell that starts with `=`, `+`, `-`, `@`, tab or CR gets a leading `'`. Up to 10,000 newest rows.

## For the integrator

1. `src/lib/admin/nav.ts`: change `forms` from `status: "planned"` to `status: "live"`.
2. Dashboard: show unread count. `countUnread()` in `src/lib/server/forms/store.ts` returns the number of rows with status `new`. Nav badge can use the same call.
3. `scripts/unit-test.mjs`: line "migration 001 applies" asserted that 001 was the only migration. It now checks `applied[0]`. Other parts that add a migration need no further change.
4. `tsconfig.json`: `next dev` and `next build` add their dist dir to `include`. Revert that before merging.
5. B2 must not wire `contact.form` or `bookademo.form` (already in the contract). Option lists (countries, industries, goals) live in `src/lib/server/forms/schemas.ts` and must match the form components.
6. Retention: submissions hold personal data and are never removed automatically. Delete is manual (`forms.manage`).
