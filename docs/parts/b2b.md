# Part B2b: Pricing, Contact, Book a Demo sections

Branch `admin-part-b2b`, base `5a40b2d`. No push, no deploy.

## What was built

16 sections in `src/cms/sections/`, each with a schema and defaults equal to today's text, links and images. Pages read them with `getSection`.

| Page | Keys | Read in |
|---|---|---|
| Pricing | `pricing.hero`, `.plans`, `.costs`, `.custom`, `.setup`, `.faq`, `.cta` | `src/components/pages/pricing-content.tsx`, `pricing-plans.tsx` |
| Contact | `contact.hero`, `contact.details` | `src/app/contact/page.tsx` |
| Book a Demo | `bookademo.hero`, `.features`, `.goals`, `.migration`, `.why`, `.faq`, `.cta` | `src/components/pages/book-a-demo-content.tsx` |

Registered in `src/cms/registry/pages/{pricing,contact,book-a-demo}.ts`. Section files: `pricing-*.ts`, `contact-*.ts`, `bookademo-*.ts`. Test: `scripts/tests/b2b.mjs`.

Notes:
- Icons are Font Awesome class text fields. Step numbers (01, 02...) on Pricing follow the list order.
- The FAQ answers are plain text, shown inside `<p>` as before. FAQ and closing banner use the shared `FaqSection` and `CtaSection` unchanged (no edits to those files). The Pricing banner buttons keep CtaSection's default buttons.
- The "Contact form" heading, `ContactForm`, `DemoBookingForm` are untouched (part A).
- The page components `PricingContent`, `PricingPlans` and `BookADemoContent` are now async server components. The pages stay static.
- Metadata exports, CSS, header and footer are untouched.

## Not wired (for the integrator)

- The plan cards (`PRICING_PLANS` in `src/components/shared/pricing-card.tsx`, grid in `pricing-plan-grid.tsx`). They are shared with the Home pricing section (B2a), so they are not edited here. Only the heading, paragraph and note around them are a section (`pricing.plans`).
- The Monthly/Yearly toggle labels, the video and the decorative shapes on Pricing. The table's `aria-label`. The `Contact form` heading.
- The sign-up URL is a link field default, not yet tied to the `signupUrl` setting.

## Checks (Node 26.14, `/Users/apple/ais-admin-b2b`)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | exit 0 |
| `node scripts/check-handlers.mjs` | ok, 31 handlers |
| `node scripts/unit-test.mjs` | 27 pass, 1 fail: `migration 001 applies` (known, any new migration trips it; same as B1) |
| `node scripts/tests/b2b.mjs` | 70 passed; with `B2B_DIST=.next-b2b` 73 passed, 0 failed |
| Build before (`5a40b2d`) and after, locked, own dist, empty temp data dir | both exit 0 |

## Proof: snapshot diff

Prerendered HTML of `/pricing`, `/contact`, `/book-a-demo` before and after, empty DB. Visible text (scripts and styles removed, whitespace folded), list of `<a href>` and list of `<img src>` compared.

| Page | Text | Links | Images |
|---|---|---|---|
| pricing | equal (5916 chars) | equal (44) | equal (32) |
| contact | equal (1203 chars) | equal (36) | equal (2) |
| book-a-demo | equal (5161 chars) | equal (37) | equal (4) |

All three are still `○` static. Each page's `x-next-cache-tags` has every `section:<key>` of its sections, so publish and rollback refresh them. Compare script is not committed (`/tmp/b2b-compare.mjs`).

## Not tested

- Exact whitespace and DOM structure (only folded text, links and images were compared). No screenshots at 1440 or 390 px. No CSS was changed.
- Publish then reload on a running server (only the tags and the merge logic are tested).
- A stored section with an unusual edit (for example an empty list) was not rendered.
