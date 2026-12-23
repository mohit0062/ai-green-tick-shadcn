#!/usr/bin/env node
// Part B2a tests: Home and About sections (registry, schemas, defaults, page wiring, publish tag on the built pages).
// Needs no server and no secrets. Optional: B2A_DIST=.next-b2a (a finished build's dist dir) checks the tags on the prerendered pages.
//   ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/b2a.mjs
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const { SECTIONS, getSectionDef } = await import("../../src/cms/registry/index.ts");
const { sectionSchema, mergeWithDefaults } = await import("../../src/lib/cms/schema.ts");
const { validate } = await import("../../src/lib/validate.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

const HOME = ["hero", "dashboard", "brands", "challenge", "features", "security", "process", "industries", "journey", "demo", "integrations", "stories", "pricing", "faq", "cta", "transactions"].map((k) => `home.${k}`);
const ABOUT = ["hero", "gallery", "mission", "faces"].map((k) => `about.${k}`);

t("registry keys are unique", new Set(SECTIONS.map((s) => s.key)).size === SECTIONS.length);
for (const key of [...HOME, ...ABOUT]) t(`registered: ${key}`, !!getSectionDef(key));
t("Home sections are exactly the 16 expected", isDeepStrictEqual(SECTIONS.filter((s) => s.key.startsWith("home.")).map((s) => s.key).sort(), [...HOME].sort()));
t("About sections are exactly the 4 expected", isDeepStrictEqual(SECTIONS.filter((s) => s.key.startsWith("about.")).map((s) => s.key).sort(), [...ABOUT].sort()));
t("no B2b key (pricing, contact, bookademo) added here", !SECTIONS.some((s) => /^(pricing|contact|bookademo)\./.test(s.key)));

const read = (p) => fs.readFileSync(p, "utf8");
const pageSrc = [
  read("src/app/page.tsx"),
  ...fs.readdirSync("src/components/home").filter((f) => f.endsWith(".tsx")).map((f) => read(`src/components/home/${f}`)),
  read("src/app/about/page.tsx"),
].join("\n");

for (const key of [...HOME, ...ABOUT]) {
  const def = getSectionDef(key);
  if (!def) continue;
  // Strict save schema accepts the defaults, and every default key has a field (and the reverse).
  const r = validate(sectionSchema(def.fields), def.defaults);
  t(`${key}: defaults pass the save schema`, r.ok, JSON.stringify(r.errors?.slice(0, 2)));
  t(`${key}: fields and default keys match`, isDeepStrictEqual(def.fields.map((f) => f.name).sort(), Object.keys(def.defaults).sort()));
  t(`${key}: empty or old stored value gives the defaults`, isDeepStrictEqual(mergeWithDefaults(def.defaults, {}), def.defaults) && isDeepStrictEqual(mergeWithDefaults(def.defaults, null), def.defaults));
  t(`${key}: the page reads it with getSection`, pageSrc.includes(`"${key}"`));
}

// A published value replaces the default field by field and leaves the rest.
const hp = getSectionDef("home.pricing");
const merged = mergeWithDefaults(hp.defaults, { title: "New title" });
t("a published field overrides the default, other fields keep defaults", merged.title === "New title" && merged.paragraph1 === hp.defaults.paragraph1);
const ab = getSectionDef("about.faces");
const merged2 = mergeWithDefaults(ab.defaults, { rowOne: [{ image: "/assets/img/team/img05.png" }] });
t("a published list replaces the whole list", merged2.rowOne.length === 1 && merged2.rowTwo.length === ab.defaults.rowTwo.length);

// Today's text spot checks (guards against a typo in a default).
const d = (k) => getSectionDef(k).defaults;
t("home.cta keeps the sign-up URL and demo link", d("home.cta").primaryHref === "https://ai-greentick-dashboard-one.vercel.app/signup" && d("home.cta").secondaryHref === "/book-a-demo");
t("home.faq has 10 items and keeps the pricing link marker", d("home.faq").items.length === 10 && d("home.faq").items[9].a.includes("[pricing page](/pricing)"));
t("home.brands has 11 + 11 logos", d("home.brands").rowOne.length === 11 && d("home.brands").rowTwo.length === 11);
t("about.faces has 11 + 12 photos", d("about.faces").rowOne.length === 11 && d("about.faces").rowTwo.length === 12);

/* ---- built output (set B2A_DIST to a finished build's dist dir) ---- */
const dist = process.env.B2A_DIST;
if (dist && fs.existsSync(path.join(dist, "server/app/index.meta"))) {
  const tagsOf = (f) => String(JSON.parse(read(path.join(dist, "server/app", f))).headers?.["x-next-cache-tags"] ?? "").split(",");
  const home = tagsOf("index.meta");
  for (const key of HOME) t(`built '/' carries section:${key}`, home.includes(`section:${key}`), home.slice(0, 6).join(","));
  const about = tagsOf("about.meta");
  for (const key of ABOUT) t(`built '/about' carries section:${key}`, about.includes(`section:${key}`), about.slice(0, 6).join(","));
} else console.log("SKIP  built-output tag check (set B2A_DIST=.next-b2a after a build)");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
