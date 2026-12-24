#!/usr/bin/env node
// Part B1 tests: migration 003, menu/settings/SEO logic, SEO list vs page files, build-time section tag.
// Needs no server and no secrets: it uses an in-memory DB. Optional HTTP checks run only when BASE answers.
//   node scripts/tests/b1.mjs
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import { openSyncDb } from "./pg-sync.mjs";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const sc = await import("../../src/lib/cms/site-content.ts");
const nav = await import("../../src/content/navigation.ts");
const { SEO_PAGES } = await import("../../src/lib/cms/seo-pages.ts");
const { validate } = await import("../../src/lib/validate.ts");
const { sectionSchema } = await import("../../src/lib/cms/schema.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

/* ---- site content tables and permissions (DATABASE_URL: a fresh, migrated test database) ---- */
const db = openSyncDb();
t("site content tables exist", ["site_settings", "site_menus", "seo_overrides"].every((n) => !!db.prepare("SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = ?").get(n)));
const has = (role, perm) => !!db.prepare("SELECT 1 FROM role_permissions rp JOIN roles r ON r.id = rp.role_id WHERE r.key = ? AND rp.permission = ?").get(role, perm);
for (const p of ["settings.read", "settings.manage", "menus.manage", "seo.manage"]) {
  t(`permission ${p} exists`, !!db.prepare("SELECT 1 FROM permissions WHERE key = ?").get(p));
  t(`super_admin has ${p}`, has("super_admin", p));
  t(`viewer lacks ${p}`, !has("viewer", p));
}
t("editor gets menus.manage and seo.manage", has("editor", "menus.manage") && has("editor", "seo.manage"));
t("editor lacks settings.read and settings.manage", !has("editor", "settings.read") && !has("editor", "settings.manage"));
let bad = false;
try {
  db.prepare("INSERT INTO site_menus (name, json) VALUES ('sidebar', '{}')").run();
} catch {
  bad = true;
}
t("site_menus accepts only header and footer", bad);
t("tables start empty (site uses built-in values)", ["site_settings", "site_menus", "seo_overrides"].every((n) => db.prepare(`SELECT COUNT(*) c FROM ${n}`).get().c === 0));

/* ---- menus ---- */
const H = sc.defaultHeaderMenu();
const F = sc.defaultFooterMenu();
t("default header menu passes the menu schema", validate(sc.menuSchema, H).ok);
t("default footer menu passes the menu schema", validate(sc.menuSchema, F).ok);
const hm0 = sc.headerModel(null);
t("headerModel(null) returns today's navigation objects", hm0.groups === nav.VISIBLE_NAV_GROUPS && hm0.order === nav.NAV_ORDER && hm0.links === nav.NAV_LINKS);
const hm1 = sc.headerModel(H);
t("default header menu rebuilds today's groups (title, href, icon, banner, columns)", isDeepStrictEqual(hm1.groups, nav.VISIBLE_NAV_GROUPS));
t("default header menu keeps order and plain links", isDeepStrictEqual(hm1.order, nav.NAV_ORDER) && isDeepStrictEqual(hm1.links, nav.NAV_LINKS));
const todayCols = [
  ...nav.VISIBLE_NAV_GROUPS.map((g) => ({
    title: g.label,
    links: [...g.items.map((i) => [i.title, i.href]), ...(g.label === "Resources" ? [["Brand Kit", "/brand-kit"]] : [])],
  })),
  { title: "Legal", links: [["Privacy Policy", "/contact"], ["Terms of Service", "/contact"], ["Refund & Cancellation Policy", "/contact"]] },
];
t("footerColumns(null) equals today's footer columns", isDeepStrictEqual(sc.footerColumns(null), todayCols));
t("footerColumns(default doc) equals today's footer columns", isDeepStrictEqual(sc.footerColumns(F), todayCols));
const edited = { items: [{ label: "Product", href: "#", children: [{ label: "WhatsApp Business API", href: "/product/whatsapp-api" }, { label: "New thing", href: "/new" }] }, { label: "Pricing", href: "/pricing" }] };
const hm2 = sc.headerModel(edited);
t("edited menu: order, group, plain link", isDeepStrictEqual(hm2.order, ["Product", "Pricing"]) && hm2.groups.length === 1 && hm2.links[0].title === "Pricing");
t("edited menu keeps icon of a known link and banner of the group", hm2.groups[0].items[0].icon === "fa-solid fa-code" && !!hm2.groups[0].feature && hm2.groups[0].columns === 2);
t("edited menu gives a default icon to a new link", typeof hm2.groups[0].items[1].icon === "string" && hm2.groups[0].items[1].icon.length > 0);
const m = (x) => validate(sc.menuSchema, x).ok;
t("menu rejects javascript: link", !m({ items: [{ label: "x", href: "javascript:alert(1)" }] }));
t("menu rejects // link", !m({ items: [{ label: "x", href: "//evil.com" }] }));
t("menu rejects empty label", !m({ items: [{ label: "", href: "/" }] }));
t("menu rejects label over 60", !m({ items: [{ label: "a".repeat(61), href: "/" }] }));
t("menu rejects unknown field", !m({ items: [{ label: "x", href: "/", icon: "y" }] }));
t("menu rejects 31 items", !m({ items: Array.from({ length: 31 }, () => ({ label: "x", href: "/" })) }));
t("menu accepts 30 items", m({ items: Array.from({ length: 30 }, () => ({ label: "x", href: "/" })) }));
t("menu rejects 21 children", !m({ items: [{ label: "x", href: "#", children: Array.from({ length: 21 }, () => ({ label: "c", href: "/" })) }] }));
t("menu rejects a second level", !m({ items: [{ label: "x", href: "#", children: [{ label: "c", href: "/", children: [] }] }] }));

/* ---- settings ---- */
const S = sc.defaultSettings();
t("default settings pass the settings schema", validate(sc.settingsSchema, S).ok);
t("signup URL default is today's value", S.signupUrl === "https://ai-greentick-dashboard-one.vercel.app/signup");
t("contact emails default to today's values", S.contactEmail === "contact@aigreentick.com" && S.salesEmail === "sales@aigreentick.com");
const sv = (patch) => validate(sc.settingsSchema, { ...S, ...patch }).ok;
t("settings reject javascript: sign-up URL", !sv({ signupUrl: "javascript:alert(1)" }));
t("settings reject empty sign-up URL", !sv({ signupUrl: "" }));
t("settings reject a WhatsApp number with letters or +", !sv({ whatsappNumber: "+91 98" }) && !sv({ whatsappNumber: "abc" }));
t("settings accept digits and empty WhatsApp number", sv({ whatsappNumber: "919876543210" }) && sv({ whatsappNumber: "" }));
t("settings reject a bad email", !sv({ contactEmail: "nope" }));
t("settings reject unknown key", !validate(sc.settingsSchema, { ...S, extra: "x" }).ok);

/* ---- SEO ---- */
const dm = { title: "T", description: "D" };
t("applySeo with no override returns the same object", sc.applySeo(dm, null) === dm && sc.applySeo(dm, { title: null, description: null, canonical: null, ogImage: null }) === dm);
const o = sc.applySeo(dm, { title: "New", description: null, canonical: "/x", ogImage: "/og.jpg" });
t("applySeo overlays title, canonical, og image", o.title === "New" && o.description === "D" && o.alternates?.canonical === "/x" && o.openGraph?.images?.[0] === "/og.jpg" && o.twitter?.card === "summary_large_image");
const sk = (x) => validate(sc.seoSchema, { title: "", description: "", canonical: "", ogImage: "", ...x }).ok;
t("seo accepts all empty", sk({}));
t("seo rejects javascript: canonical", !sk({ canonical: "javascript:x" }));
t("seo rejects canonical without scheme or slash", !sk({ canonical: "example.com" }));
t("seo rejects // og image", !sk({ ogImage: "//evil.com/a.png" }));
t("seo rejects title over 120", !sk({ title: "a".repeat(121) }));

/* ---- SEO list matches the page files ---- */
const lit = (s) => JSON.stringify(s);
for (const p of SEO_PAGES) {
  const src = fs.readFileSync(p.file, "utf8");
  if (p.file.endsWith("layout.tsx")) {
    t(`seo list '${p.path}' matches root layout`, src.includes(lit(p.title)) && src.includes(lit(p.description)));
    t("home page applies SEO override", /seoFor\("\/", \{\}\)/.test(fs.readFileSync("src/app/page.tsx", "utf8")));
    continue;
  }
  t(`seo list '${p.path}' matches ${p.file}`, src.includes(lit(p.title)) && src.includes(lit(p.description)));
  t(`${p.file} uses seoFor("${p.path}")`, src.includes(`seoFor(${lit(p.path)}, DEFAULT_META)`) && !/export const metadata/.test(src));
}

/* ---- new section field types ---- */
const fields = [
  { name: "mode", type: "select", label: "Mode", options: [{ value: "a", label: "A" }, { value: "b", label: "B" }] },
  { name: "n", type: "number", label: "N", min: 1, max: 5, integer: true },
  { name: "on", type: "boolean", label: "On" },
];
const ss = sectionSchema(fields);
t("select, number, boolean accept valid values", validate(ss, { mode: "a", n: 3, on: true }).ok);
t("select rejects a value not in options", !validate(ss, { mode: "z", n: 3, on: true }).ok);
t("number rejects out of range, fraction and text", !validate(ss, { mode: "a", n: 6, on: true }).ok && !validate(ss, { mode: "a", n: 2.5, on: true }).ok && !validate(ss, { mode: "a", n: "3", on: true }).ok);
t("boolean rejects text", !validate(ss, { mode: "a", n: 3, on: "yes" }).ok);

/* ---- build-time section tag (steering fix) ---- */
const gs = fs.readFileSync("src/lib/cms/get-section.ts", "utf8");
const buildBranch = gs.slice(gs.indexOf('"phase-production-build"'), gs.indexOf("try {", gs.indexOf('"phase-production-build"')));
t("get-section: build branch records the section tag with unstable_cache", /unstable_cache\([^]*sectionTag\(key\)/.test(buildBranch));
t("get-section: build branch never touches the store or DB", !/getStore|getDb|currentSession|draftMode/.test(buildBranch));
t("get-section: build cache key differs from the run-time key", buildBranch.includes('"section-build"') && gs.includes('["section", key]'));
const st = fs.readFileSync("src/lib/cms/settings.ts", "utf8");
t("settings: build read records the site tag and uses its own key", st.includes('["site-content-build"]') && st.includes('["site-content"]') && /NEXT_PHASE === "phase-production-build"/.test(st));

/* ---- settings reach the site (fix-qa1) ---- */
const cp = fs.readFileSync("src/app/contact/page.tsx", "utf8");
const wa = fs.readFileSync("src/components/layout/whatsapp-button.tsx", "utf8");
const cd = (await import("../../src/cms/sections/contact-details.ts")).CONTACT_DETAILS_DEFAULTS;
const emails = cd.methods[0].lines.map((l) => l.text);
t("contact defaults equal the built-in settings emails", emails[0] === S.contactEmail && emails[1] === S.salesEmail);
t("contact page reads all five contact settings", ["contactEmail", "salesEmail", "phone", "address", "hours"].every((k) => cp.includes(`getSetting("${k}"`)));
t("contact page keeps built-in values as the defaults", cp.includes("defaultSettings()") && cp.includes("builtIn.contactEmail") && cp.includes("builtIn.salesEmail"));
t("contact page stays static (no cookies, headers or dynamic export)", !/cookies\(|headers\(|force-dynamic|noStore|unstable_noStore/.test(cp));
t("whatsapp button reads number and message settings", wa.includes('getSetting("whatsappNumber"') && wa.includes('getSetting("whatsappMessage"'));
t("whatsapp button still falls back to /contact without a number", wa.includes(': "/contact"') && /NUMBER \?/.test(wa));
t("whatsapp button stays static", !/cookies\(|headers\(|force-dynamic|noStore/.test(wa));
t("default WhatsApp message is today's text", S.whatsappMessage === "Hi AI GreenTick, I would like to know more about your WhatsApp Business API platform.");

/* ---- built output (set B1_DIST to a finished build's dist dir) ---- */
const dist = process.env.B1_DIST;
if (dist && fs.existsSync(path.join(dist, "server/app/index.meta"))) {
  const meta = JSON.parse(fs.readFileSync(path.join(dist, "server/app/index.meta"), "utf8"));
  const tags = String(meta.headers?.["x-next-cache-tags"] ?? "");
  t("built '/' carries the site-content tag", tags.includes("site-content"), tags.slice(0, 200));
  const sectionTags = tags.split(",").filter((x) => x.startsWith("section:"));
  t("built '/' carries section:<key> tags (publish and rollback refresh it)", sectionTags.length > 0, tags.slice(0, 200));
} else console.log("SKIP  built-output tag check (set B1_DIST=.next-b1 after a build)");

/* ---- optional HTTP: every new admin API refuses an anonymous caller ---- */
const BASE = process.env.BASE;
if (BASE) {
  for (const p of ["/api/admin/settings", "/api/admin/menus/header", "/api/admin/seo", "/api/admin/seo/about", "/api/admin/pages"]) {
    try {
      const r = await fetch(BASE + p, { redirect: "manual" });
      t(`GET ${p} without a session is 401`, r.status === 401, `status ${r.status}`);
    } catch {
      t(`GET ${p} reachable`, false, "server not reachable");
    }
  }
} else console.log("SKIP  HTTP checks (set BASE to a running server)");

console.log(`\nb1: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
