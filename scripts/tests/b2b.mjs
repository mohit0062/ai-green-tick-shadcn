#!/usr/bin/env node
// Part B2b tests: Pricing, Contact and Book a Demo sections. No server, no secrets.
//   ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/b2b.mjs
// Optional: B2B_DIST=.next-b2b after a build checks that the prerendered pages carry the section tags.
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const { validate } = await import("../../src/lib/validate.ts");
const { sectionSchema, mergeWithDefaults } = await import("../../src/lib/cms/schema.ts");
const { PRICING_SECTIONS } = await import("../../src/cms/registry/pages/pricing.ts");
const { CONTACT_SECTIONS } = await import("../../src/cms/registry/pages/contact.ts");
const { BOOK_A_DEMO_SECTIONS } = await import("../../src/cms/registry/pages/book-a-demo.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

const pages = [
  { name: "pricing", prefix: "pricing.", list: PRICING_SECTIONS, count: 7, file: "src/components/pages/pricing-content.tsx", extra: ["src/components/pages/pricing-plans.tsx"], route: "pricing" },
  { name: "contact", prefix: "contact.", list: CONTACT_SECTIONS, count: 2, file: "src/app/contact/page.tsx", extra: [], route: "contact" },
  { name: "book-a-demo", prefix: "bookademo.", list: BOOK_A_DEMO_SECTIONS, count: 7, file: "src/components/pages/book-a-demo-content.tsx", extra: [], route: "book-a-demo" },
];

for (const p of pages) {
  t(`${p.name}: ${p.count} sections registered`, p.list.length === p.count, String(p.list.length));
  const keys = p.list.map((s) => s.key);
  t(`${p.name}: keys are unique and start with ${p.prefix}`, new Set(keys).size === keys.length && keys.every((k) => k.startsWith(p.prefix)));
  const src = [p.file, ...p.extra].map((f) => fs.readFileSync(f, "utf8")).join("\n");
  for (const s of p.list) {
    t(`${s.key}: defaults pass the save schema`, validate(sectionSchema(s.fields), s.defaults).ok, JSON.stringify(validate(sectionSchema(s.fields), s.defaults)).slice(0, 300));
    t(`${s.key}: an empty or missing stored value gives the defaults`, isDeepStrictEqual(mergeWithDefaults(s.defaults, null), s.defaults) && isDeepStrictEqual(mergeWithDefaults(s.defaults, {}), s.defaults));
    t(`${s.key}: the page reads it with getSection`, src.includes(`getSection("${s.key}"`));
    const first = Object.keys(s.defaults)[0];
    const changed = typeof s.defaults[first] === "string" ? { [first]: "Edited text" } : null;
    if (changed) t(`${s.key}: a published value reaches the page data`, mergeWithDefaults(s.defaults, changed)[first] === "Edited text");
  }
}

// The forms stay out of B2b: no section key for them, and the form components are not edited here.
const all = [...PRICING_SECTIONS, ...CONTACT_SECTIONS, ...BOOK_A_DEMO_SECTIONS].map((s) => s.key);
t("no section for contact.form or bookademo.form", !all.includes("contact.form") && !all.includes("bookademo.form"));

// A stored list can be longer than the default and keeps its own items.
const faq = PRICING_SECTIONS.find((s) => s.key === "pricing.faq");
const longer = mergeWithDefaults(faq.defaults, { items: [...faq.defaults.items, { q: "New?", a: "Yes." }] });
t("pricing.faq: a longer stored list is kept", longer.items.length === faq.defaults.items.length + 1 && longer.items.at(-1).q === "New?");

/* ---- built output ---- */
const dist = process.env.B2B_DIST;
if (dist) {
  for (const p of pages) {
    const f = path.join(dist, "server/app", `${p.route}.meta`);
    if (!fs.existsSync(f)) {
      t(`built /${p.route} has a meta file`, false, f);
      continue;
    }
    const meta = JSON.parse(fs.readFileSync(f, "utf8"));
    const tags = String(meta.headers?.["x-next-cache-tags"] ?? "").split(",");
    const missing = p.list.map((s) => `section:${s.key}`).filter((k) => !tags.includes(k));
    t(`built /${p.route} is static and carries every section tag`, missing.length === 0, missing.join(" "));
  }
} else console.log("SKIP  built-output tag check (set B2B_DIST=.next-b2b after a build)");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
