#!/usr/bin/env node
// Analytics settings, CSP, consent cookie and JSON-LD builders. No server and no database needed.
//   node scripts/tests/analytics.mjs
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const an = await import("../../src/lib/cms/analytics.ts");
const sc = await import("../../src/lib/cms/site-content.ts");
const ld = await import("../../src/lib/cms/jsonld.ts");
const { validate } = await import("../../src/lib/validate.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

const S = sc.defaultSettings();
const ok = (patch) => validate(sc.settingsSchema, { ...S, ...patch }).ok;
t("default settings (all analytics empty) pass the schema", ok({}));
t("settings list has the 6 analytics keys", an.ANALYTICS_KEYS.every((k) => sc.SETTING_KEYS.includes(k)) && sc.SETTING_KEYS.length === 14);
t("GA4: G-ABCD123456 ok, bad ones rejected", ok({ ga4Id: "G-ABCD123456" }) && !ok({ ga4Id: "UA-1234-1" }) && !ok({ ga4Id: "g-abcd123456" }) && !ok({ ga4Id: "G-<script>" }));
t("Clarity: ok / rejected", ok({ clarityId: "abcd1234ef" }) && !ok({ clarityId: "ABC" }) && !ok({ clarityId: "abcd 1234" }));
t("Meta Pixel: digits only", ok({ metaPixelId: "123456789012345" }) && !ok({ metaPixelId: "12ab" }) && !ok({ metaPixelId: "1234567" }));
t("Ads ID: AW- form", ok({ adsId: "AW-123456789" }) && !ok({ adsId: "123456789" }) && !ok({ adsId: "AW-12" }));
t("Ads label needs the Ads ID", ok({ adsId: "AW-123456789", adsLabel: "AbC-D_efGhIjKl" }) && !ok({ adsLabel: "AbC-D_efGhIjKl" }));
t("Ads label rejects quotes and spaces", !ok({ adsId: "AW-123456789", adsLabel: 'ab"c d' }));
const code = "abcDEF1234567890abcdEFGH_-xyz";
t("Search Console: bare code ok, short code rejected", ok({ gscCode: code }) && !ok({ gscCode: "abc" }));
const g = validate(sc.settingsSchema, { ...S, gscCode: `<meta name="google-site-verification" content="${code}" />` });
t("Search Console: whole meta tag is reduced to the code", g.ok && g.value.gscCode === code);
t("an unknown key is still rejected", !validate(sc.settingsSchema, { ...S, extra: "x" }).ok);

t("no tag set: no CSP and no cookie notice", an.cspFor({}) === null && !an.needsConsent({}) && !an.needsConsent({ gscCode: code }));
const csp = an.cspFor({ metaPixelId: "123456789012345" });
t("CSP with only Meta Pixel names only Meta hosts", /connect\.facebook\.net/.test(csp) && !/google|clarity/.test(csp));
const csp2 = an.cspFor({ ga4Id: "G-ABCD123456", clarityId: "abcd1234ef" });
t("CSP with GA4 and Clarity names their hosts, not Meta", /googletagmanager/.test(csp2) && /clarity\.ms/.test(csp2) && !/facebook|doubleclick/.test(csp2));
t("CSP has no eval in production, eval in dev", !/unsafe-eval/.test(csp) && /unsafe-eval/.test(an.cspFor({ ga4Id: "G-ABCD123456" }, true)));

t("consent cookie round trip", JSON.stringify(an.parseConsent(an.formatConsent({ analytics: true, ads: false }))) === '{"analytics":true,"ads":false}');
t("bad consent cookie = no choice", an.parseConsent("a2m0") === null && an.parseConsent("") === null && an.parseConsent(undefined) === null);

/* JSON-LD: serialise as the page does, then parse the script body back. */
const site = "https://example.com";
const back = (d) => JSON.parse(ld.ldString(d));
const g1 = back(ld.siteGraph(site, { email: "a@b.co", phone: "123" }));
t("Organization + WebSite graph parses", g1["@graph"].map((x) => x["@type"]).join() === "Organization,WebSite" && g1["@graph"][0].url === site);
const f = back(ld.faqPage([{ q: "Q1?", a: "A1" }, { q: "", a: "x" }]));
t("FAQPage has 1 question (empty dropped)", f["@type"] === "FAQPage" && f.mainEntity.length === 1 && f.mainEntity[0].acceptedAnswer.text === "A1");
t("FAQPage with no items is null", ld.faqPage([]) === null);
const a = back(ld.article(site, { path: "/blog/x", headline: "H", image: "/m/a.png", author: "Ann", published: "2026-01-01T00:00:00.000Z" }));
t("Article parses with absolute image and URL", a["@type"] === "Article" && a.image[0] === "https://example.com/m/a.png" && a.mainEntityOfPage["@id"] === "https://example.com/blog/x" && a.author.name === "Ann");
const b = back(ld.pageTrail(site, "/pricing"));
t("BreadcrumbList for /pricing: Home, Pricing", b.itemListElement.length === 2 && b.itemListElement[1].item === "https://example.com/pricing" && b.itemListElement[1].position === 2);
t("no trail for home or unknown paths", ld.pageTrail(site, "/") === null && ld.pageTrail(site, "/nope") === null);
t("script text cannot close the tag", !ld.ldString({ x: "</script><b>" }).includes("</"));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
