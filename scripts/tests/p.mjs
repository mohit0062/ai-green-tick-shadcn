#!/usr/bin/env node
// Part P tests: the four Product pages (WhatsApp API, Campaigns, Chatbot, Inbox). No server, no secrets.
//   node scripts/tests/p.mjs
// Optional: P_DIST=.next-p after a build checks that the prerendered pages carry the section tags.
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const { validate } = await import("../../src/lib/validate.ts");
const { sectionSchema, mergeWithDefaults } = await import("../../src/lib/cms/schema.ts");
const { PRODUCT_WHATSAPP_API_SECTIONS } = await import("../../src/cms/registry/pages/product-whatsapp-api.ts");
const { PRODUCT_CAMPAIGNS_SECTIONS } = await import("../../src/cms/registry/pages/product-campaigns.ts");
const { PRODUCT_CHATBOT_SECTIONS } = await import("../../src/cms/registry/pages/product-chatbot.ts");
const { PRODUCT_INBOX_SECTIONS } = await import("../../src/cms/registry/pages/product-inbox.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

const pages = [
  { name: "whatsapp-api", list: PRODUCT_WHATSAPP_API_SECTIONS, count: 9, route: "product/whatsapp-api" },
  { name: "campaigns", list: PRODUCT_CAMPAIGNS_SECTIONS, count: 8, route: "product/campaigns" },
  { name: "chatbot", list: PRODUCT_CHATBOT_SECTIONS, count: 9, route: "product/chatbot" },
  { name: "inbox", list: PRODUCT_INBOX_SECTIONS, count: 9, route: "product/inbox" },
];

for (const p of pages) {
  t(`${p.name}: ${p.count} sections registered`, p.list.length === p.count, String(p.list.length));
  const keys = p.list.map((s) => s.key);
  t(`${p.name}: keys are unique and start with ${p.name}.`, new Set(keys).size === keys.length && keys.every((k) => k.startsWith(p.name + ".")));
  const src = fs.readFileSync(`src/app/${p.route}/page.tsx`, "utf8");
  for (const s of p.list) {
    const r = validate(sectionSchema(s.fields), s.defaults);
    t(`${s.key}: defaults pass the save schema`, r.ok, JSON.stringify(r).slice(0, 300));
    t(`${s.key}: an empty or missing stored value gives the defaults`, isDeepStrictEqual(mergeWithDefaults(s.defaults, null), s.defaults) && isDeepStrictEqual(mergeWithDefaults(s.defaults, {}), s.defaults));
    t(`${s.key}: the page reads it with getSection`, src.includes(`getSection("${s.key}"`));
    t(`${s.key}: every default field has an editor field`, Object.keys(s.defaults).every((k) => s.fields.some((f) => f.name === k)));
  }
}

// A stored list can be longer than the default and keeps its own items.
const faq = PRODUCT_CHATBOT_SECTIONS.find((s) => s.key === "chatbot.faq");
const longer = mergeWithDefaults(faq.defaults, { items: [...faq.defaults.items, { q: "New?", a: "Yes." }] });
t("chatbot.faq: a longer stored list is kept", longer.items.length === faq.defaults.items.length + 1 && longer.items.at(-1).q === "New?");

/* ---- built output ---- */
const dist = process.env.P_DIST;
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
} else console.log("SKIP  built-output tag check (set P_DIST=.next-p after a build)");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
