#!/usr/bin/env node
// Lead management, campaign capture, click tracking and the Campaigns report.
//   Part 1 (no server, no database): cookie parsing, credit rule, link classes, CSV columns.
//   Part 2 (needs BASE and DATABASE_URL of the same throwaway database): HTTP and database checks. SAMPLE DATA ONLY.
//   DATABASE_URL=postgresql://ais@127.0.0.1:55442/<test db> BASE=http://localhost:3200 node scripts/tests/leads.mjs
// For the rate-limit check start the server with CLICK_RATE_PER_MIN=40 and pass the same value to this script.
import crypto from "node:crypto";
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const { attributionFromCookies, credit, readTouchCookie, sanitizeTouch } = await import("../../src/lib/server/leads/attribution.ts");
const { classifyLink } = await import("../../src/lib/site/click-kind.ts");
const { toCsv } = await import("../../src/lib/server/forms/csv.ts");

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};
const cookie = (o) => encodeURIComponent(JSON.stringify(o));

// ---------- Part 1: pure code
{
  const s = sanitizeTouch({ utm_source: "  Google\u0000 ", utm_campaign: "x".repeat(500), evil: "<script>", gclid: 5, landing: "/pricing" });
  t("sanitize: unknown keys and non-text values dropped", s && !("evil" in s) && !("gclid" in s) && s.landing === "/pricing");
  t("sanitize: control characters removed, long text cut", s.utm_source === "Google" && s.utm_campaign.length === 150);
  t("sanitize: nothing usable gives null", sanitizeTouch({ a: 1 }) === null && sanitizeTouch("x") === null && sanitizeTouch([1]) === null);
  t("cookie: bad JSON gives null", readTouchCookie("ais_ft=%7Bnot-json", "ais_ft") === null);
  t("cookie: huge header is ignored", readTouchCookie("ais_ft=" + "a".repeat(9000), "ais_ft") === null);
  t("cookie: found among other cookies", readTouchCookie(`a=1; ais_ft=${cookie({ utm_source: "g" })}; b=2`, "ais_ft")?.utm_source === "g");

  const ad = { utm_source: "Google", utm_campaign: "Diwali_Sale", utm_medium: "cpc", landing: "/" };
  const ref = { referrer: "https://www.example.org/post", landing: "/blog" };
  t("credit: last touch with a campaign wins", credit({ utm_source: "facebook", utm_campaign: "a" }, ad).campaign === "diwali_sale" && credit({ utm_source: "facebook", utm_campaign: "a" }, ad).source === "google");
  t("credit: first touch is used when the last one only has a referrer", credit(ad, ref).campaign === "diwali_sale");
  t("credit: referrer host becomes the source (www removed)", credit(null, ref).source === "example.org" && credit(null, ref).campaign === "");
  t("credit: gclid alone counts as google, fbclid as facebook", credit(null, { gclid: "abc" }).source === "google" && credit(null, { fbclid: "abc" }).source === "facebook");
  t("credit: nothing gives direct", credit(null, null).source === "direct" && credit(null, null).campaign === "");
  const a = attributionFromCookies(`ais_ft=${cookie(ad)}; ais_lt=${cookie(ref)}`);
  t("attributionFromCookies reads both touches", a.first?.utm_campaign === "Diwali_Sale" && a.last?.referrer === ref.referrer && a.campaign === "diwali_sale");

  const K = [
    ["https://wa.me/919876543210?text=Hi", "Chat", "whatsapp"],
    ["https://api.whatsapp.com/send?phone=1", "", "whatsapp"],
    ["tel:+919876543210", "Call us", "phone"],
    ["mailto:hello@example.org", "Email", "email"],
    ["/book-a-demo", "Anything", "demo"],
    ["/pricing", "Book a Demo", "demo"],
    ["https://dash.example.org/signup", "Go", "signup"],
    ["/x", "Get Started with AI GreenTick", "signup"],
    ["/x", "Start free", "signup"],
    ["/contact", "Talk to Sales", "sales"],
    ["/about", "About us", null],
    ["https://example.org/blog/how-to-get-started", "Read more", null],
    ["javascript:alert(1)", "Get started", null],
  ];
  for (const [h, x, want] of K) t(`link ${h} "${x}" -> ${want}`, classifyLink(h, x) === want, String(classifyLink(h, x)));

  const row = { id: 1, created_at: "2026-12-01T00:00:00.000Z", form: "demo", status: "won", name: "Asha", email: "a@example.org", phone: "+91 98765 43210", consent: 0, data_json: "{}", owner_name: "Ravi", follow_up_on: "2026-12-10", deal_value: 25000, notes: "=HYPERLINK(1)", campaign: "diwali", source: "google", first_touch: { utm_source: "google", gclid: "g1" }, last_touch: { referrer: "https://x.org/a" } };
  const csv = toCsv([row]).split("\r\n");
  t("csv: header has stage, owner, follow-up, value, campaign and touch columns", ["stage", "owner", "follow_up_on", "deal_value_rupees", "notes", "campaign", "source", "first_gclid", "last_referrer"].every((c) => csv[0].split(",").includes(c)));
  t("csv: values in place and a formula in notes is made text", csv[1].includes(",won,") && csv[1].includes(",Ravi,2026-12-10,25000,'=HYPERLINK(1),diwali,google,") && csv[1].includes("https://x.org/a"));
}

const BASE = process.env.BASE;
if (!BASE || !process.env.DATABASE_URL) {
  console.log("SKIP  part 2 needs BASE and DATABASE_URL");
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

// ---------- Part 2: server + database
const { openSyncDb } = await import("./pg-sync.mjs");
const { hashPassword } = await import("../../src/lib/server/core/password.mjs");
const db = openSyncDb();
const rnd = () => crypto.randomBytes(12).toString("base64url") + "Aa1";
const TAG = "tst" + crypto.randomBytes(3).toString("hex");

async function mkUser(role, tag) {
  const pw = rnd();
  const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
  const r = db.prepare("SELECT id FROM roles WHERE key = ?").get(role);
  const id = db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?) RETURNING id").get(email, tag, await hashPassword(pw), r.id).id;
  return { email, pw, id, name: tag };
}

class Client {
  jar = {};
  csrf = "";
  async req(p, { method = "GET", body, headers = {}, origin = BASE, rawBody } = {}) {
    const h = { ...headers };
    if (body !== undefined || rawBody !== undefined) h["content-type"] = "application/json";
    if (method !== "GET") {
      if (origin) h.origin = origin;
      if (this.csrf && !("x-csrf-token" in h)) h["x-csrf-token"] = this.csrf;
    }
    const c = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
    if (c && !h.cookie) h.cookie = c;
    const res = await fetch(BASE + p, { method, headers: h, body: rawBody ?? (body !== undefined ? JSON.stringify(body) : undefined), redirect: "manual" });
    for (const sc of res.headers.getSetCookie?.() ?? []) {
      const [kv] = sc.split(";");
      const i = kv.indexOf("=");
      const v = kv.slice(i + 1);
      if (v === "" || /max-age=0/i.test(sc)) delete this.jar[kv.slice(0, i)];
      else this.jar[kv.slice(0, i)] = v;
    }
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {}
    return { status: res.status, json, text, headers: res.headers };
  }
  async login(u) {
    const r = await this.req("/api/admin/auth/login", { method: "POST", body: { email: u.email, password: u.pw } });
    if (r.status !== 200) return r;
    this.csrf = (await this.req("/api/admin/auth/me")).json.data.csrf;
    return r;
  }
}

const sup = await mkUser("super_admin", "lsuper");
const ed = await mkUser("editor", "leditor");
const vw = await mkUser("viewer", "lviewer");
const off = await mkUser("editor", "loff");
db.prepare("UPDATE users SET disabled = true WHERE id = ?").run(off.id);
const S = new Client();
const E = new Client();
const V = new Client();
t("sample users can sign in", (await S.login(sup)).status === 200 && (await E.login(ed)).status === 200 && (await V.login(vw)).status === 200);

const mkLead = (o = {}) =>
  db
    .prepare("INSERT INTO form_submissions (form, status, name, email, phone, data_json, campaign, source, deal_value, created_at, assigned_to) VALUES (?,?,?,?,?,?,?,?,?,?,?) RETURNING id")
    .get(o.form ?? "contact", o.status ?? "new", o.name ?? `Lead ${TAG}`, o.email ?? `${TAG}@example.org`, "+91 98765 43210", "{}", o.campaign ?? "", o.source ?? "", o.deal ?? null, o.at ?? new Date().toISOString(), o.owner ?? null).id;
const J = (x) => (typeof x === "string" ? JSON.parse(x) : x);
const count = (sql, ...a) => Number(db.prepare(sql).get(...a).n);

// ---- permissions
{
  const id = mkLead({ name: `Perm ${TAG}` });
  t("viewer can read leads and the report", (await V.req("/api/admin/forms")).status === 200 && (await V.req("/api/admin/campaigns")).status === 200 && (await V.req("/api/admin/campaigns/spend")).status === 200);
  t("viewer cannot edit a lead or enter spend", (await V.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "contacted" } })).status === 403 && (await V.req("/api/admin/campaigns/spend", { method: "POST", body: { campaign: "a", source: "b", month: "2026-12", amount: 1 } })).status === 403);
  t("editor can edit a lead", (await E.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "contacted" } })).status === 200);
  t("editor cannot delete a lead or download the spreadsheet", (await E.req(`/api/admin/forms/${id}`, { method: "DELETE" })).status === 403 && (await E.req("/api/admin/forms/export")).status === 403);
  t("anonymous gets 401 on the report and on lead edits", (await new Client().req("/api/admin/campaigns")).status === 401 && (await new Client().req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "won" } })).status === 401);
  t("pages: viewer opens Leads and Campaigns, anonymous is sent to sign-in", (await V.req("/admin/forms")).status === 200 && (await V.req("/admin/campaigns")).status === 200 && [302, 303, 307, 308].includes((await new Client().req("/admin/campaigns")).status));
}

// ---- lead fields, validation, audit
{
  const id = mkLead({ name: `Edit ${TAG}` });
  const p = (body, c = E) => c.req(`/api/admin/forms/${id}`, { method: "PATCH", body });
  let r = await p({ status: "demo_booked", assigned_to: ed.id, notes: "Called, wants a demo. SECRET-NOTE-TEXT", follow_up_on: "2026-12-30", deal_value: 45000 });
  const row = db.prepare("SELECT status, assigned_to, notes, follow_up_on::text d, deal_value FROM form_submissions WHERE id = ?").get(id);
  t("all five fields save", r.status === 200 && row.status === "demo_booked" && row.assigned_to === ed.id && row.d === "2026-12-30" && row.deal_value === 45000 && row.notes.includes("wants a demo"), r.text.slice(0, 200));
  t("answer carries the owner name", r.json?.data?.owner_name === "leditor");
  r = await p({ follow_up_on: null, assigned_to: null, deal_value: null });
  const cleared = db.prepare("SELECT assigned_to, follow_up_on, deal_value, status FROM form_submissions WHERE id = ?").get(id);
  t("null clears owner, follow-up day and deal value, stage stays", r.status === 200 && cleared.assigned_to === null && cleared.follow_up_on === null && cleared.deal_value === null && cleared.status === "demo_booked");
  t("old stage names are refused", (await p({ status: "handled" })).status === 400 && (await p({ status: "read" })).status === 400);
  t("bad values are refused", (await p({ follow_up_on: "2026-02-31" })).status === 400 && (await p({ deal_value: -5 })).status === 400 && (await p({ deal_value: 1.5 })).status === 400 && (await p({ notes: "x".repeat(5001) })).status === 400 && (await p({ extra: 1 })).status === 400);
  t("an empty change is refused", (await p({})).status === 400);
  t("a disabled user cannot own a lead", (await p({ assigned_to: off.id })).status === 400 && (await p({ assigned_to: 99999999 })).status === 400);
  t("unknown lead is 404", (await E.req("/api/admin/forms/99999999", { method: "PATCH", body: { status: "won" } })).status === 404);
  t("PATCH without the security token is 403", (await p({ status: "won" }, Object.assign(new Client(), { jar: E.jar, csrf: "wrong" }))).status === 403);
  const au = db.prepare("SELECT summary, before_json, after_json, user_email FROM audit_log WHERE action = 'leads.update' AND target_id = ? ORDER BY id").all(String(id));
  t("each change is in the audit log with before and after", au.length >= 2 && au[0].after_json.includes("demo_booked") && au[0].user_email === ed.email);
  t("audit keeps the length of the notes, not the notes", au.every((a) => !`${a.summary}${a.before_json}${a.after_json}`.includes("SECRET-NOTE-TEXT")) && au[0].after_json.includes("notes_length"));
  const n = count("SELECT COUNT(*) n FROM audit_log WHERE action = 'leads.update' AND target_id = ?", String(id));
  await p({ status: "demo_booked" });
  t("a save that changes nothing writes no audit row", count("SELECT COUNT(*) n FROM audit_log WHERE action = 'leads.update' AND target_id = ?", String(id)) === n);
}

// ---- filters and spreadsheet
{
  const day = (d) => `2026-11-${d}T10:00:00Z`;
  const a = mkLead({ name: `F-A ${TAG}`, status: "won", campaign: `${TAG}_a`, source: "google", owner: ed.id, at: day("05"), deal: 12000 });
  const b = mkLead({ name: `F-B ${TAG}`, status: "lost", campaign: `${TAG}_b`, source: "facebook", at: day("15") });
  const c = mkLead({ name: `F-C ${TAG}`, status: "new", campaign: "", source: "direct", at: day("25"), form: "demo" });
  const ids = (j) => j.data.map((x) => x.id).filter((i) => [a, b, c].includes(i)).sort();
  const q = async (qs) => ids((await S.req(`/api/admin/forms?limit=500&${qs}`)).json);
  t("filter by stage", JSON.stringify(await q("status=won")) === JSON.stringify([a]));
  t("filter by owner, and by nobody", JSON.stringify(await q(`owner=${ed.id}`)) === JSON.stringify([a]) && JSON.stringify(await q("owner=none")) === JSON.stringify([b, c].sort()));
  t("filter by campaign, and by no campaign", JSON.stringify(await q(`campaign=${TAG}_b`)) === JSON.stringify([b]) && JSON.stringify(await q("campaign=none")) === JSON.stringify([c]));
  t("filter by days (both ends count)", JSON.stringify(await q("from=2026-11-05&to=2026-11-15")) === JSON.stringify([a, b].sort()) && JSON.stringify(await q("from=2026-11-16&to=2026-11-30")) === JSON.stringify([c]));
  t("filter by form and by search text", JSON.stringify(await q("form=demo")) === JSON.stringify([c]) && JSON.stringify(await q(`q=f-a ${TAG}`)) === JSON.stringify([a]));
  t("a bad date is ignored, not an error", (await S.req("/api/admin/forms?from=nope&to=2026-13-99")).status === 200);
  const csv = await S.req(`/api/admin/forms/export?campaign=${TAG}_a&status=won`);
  const lines = csv.text.trim().split("\r\n");
  t("export follows the filters and has the new fields", csv.status === 200 && lines.length === 2 && lines[1].includes(`F-A ${TAG}`) && lines[1].includes("12000") && lines[1].includes("lsuper") === false && lines[0].includes("stage") && lines[1].includes("leditor") && lines[1].includes(`${TAG}_a,google`), lines.join(" | ").slice(0, 300));
}

// ---- cookies on a real form post
{
  const tok = (await new Client().req("/api/forms/token?form=contact")).json?.data?.token;
  await new Promise((r) => setTimeout(r, 3300));
  const first = { utm_source: "Google", utm_medium: "cpc", utm_campaign: `${TAG}_Ads`, utm_term: "whatsapp api", gclid: "G123", landing: "/pricing", referrer: "https://www.google.com/" };
  const last = { referrer: "https://news.example.org/x", landing: "/blog" };
  const email = `${TAG}-form@example.org`;
  const r = await new Client().req("/api/forms/contact", {
    method: "POST",
    headers: { cookie: `ais_ft=${cookie(first)}; ais_lt=${cookie(last)}` },
    body: { name: `Form ${TAG}`, email, phone: "+91 98765 43210", message: "Hello", ft: tok },
  });
  if (r.status === 429) console.log("SKIP  form post was capped by FORMS_HOURLY_CAP; cookie capture not checked");
  else {
    const row = db.prepare("SELECT campaign, source, first_touch, last_touch FROM form_submissions WHERE email = ?").get(email);
    t("a form post saves first touch, last touch, campaign and source", r.status === 200 && row?.campaign === `${TAG}_ads` && row.source === "google" && J(row.first_touch)?.gclid === "G123" && J(row.last_touch)?.landing === "/blog" && J(row.first_touch).utm_term === "whatsapp api", r.text.slice(0, 200));
    const tok2 = (await new Client().req("/api/forms/token?form=contact")).json?.data?.token;
    await new Promise((r2) => setTimeout(r2, 3300));
    const email2 = `${TAG}-form2@example.org`;
    const r2 = await new Client().req("/api/forms/contact", {
      method: "POST",
      headers: { cookie: `ais_ft=${cookie({ utm_source: "x", evil: "<b>", utm_campaign: "y".repeat(900) })}; ais_lt=%7Bbroken` },
      body: { name: `Form2 ${TAG}`, email: email2, phone: "+91 98765 43210", message: "Hello", ft: tok2 },
    });
    if (r2.status !== 429) {
      const row2 = db.prepare("SELECT campaign, first_touch, last_touch FROM form_submissions WHERE email = ?").get(email2);
      t("a damaged or oversized cookie is cut or ignored and the lead is still saved", r2.status === 200 && row2?.last_touch === null && !("evil" in (J(row2.first_touch) ?? {})) && J(row2.first_touch).utm_campaign.length === 150);
    }
  }
}

// ---- click tracking
{
  const clicks0 = count("SELECT COUNT(*) n FROM click_events");
  const post = (body, o = {}) => new Client().req("/api/track/click", { method: "POST", body, headers: { "x-forwarded-for": "203.0.113.77", ...(o.headers ?? {}) }, ...o });
  let r = await post({ kind: "whatsapp", page: "/pricing?x=1#top", campaign: `${TAG}_Ads`, source: "Google" });
  const row = db.prepare("SELECT kind, page, campaign, source FROM click_events ORDER BY id DESC LIMIT 1").get();
  t("a click is stored with page (no query), campaign and source", r.status === 204 && row.kind === "whatsapp" && row.page === "/pricing" && row.campaign === `${TAG}_ads` && row.source === "google" && count("SELECT COUNT(*) n FROM click_events") === clicks0 + 1, `${r.status}`);
  for (const k of ["signup", "demo", "sales", "phone", "email"]) await post({ kind: k, page: "/" });
  t("all six kinds are accepted", count("SELECT COUNT(DISTINCT kind) n FROM click_events WHERE at > now() - interval '1 minute'") >= 6);
  const cols = db.prepare("SELECT column_name FROM information_schema.columns WHERE table_name = 'click_events'").all().map((x) => x.column_name).sort().join(",");
  t("the click table has no address, agent or visitor column", cols === "at,campaign,id,kind,page,source", cols);
  t("no raw visitor address is kept anywhere", count("SELECT COUNT(*) n FROM login_attempts WHERE key LIKE '%203.0.113.77%'") === 0 && count("SELECT COUNT(*) n FROM click_events WHERE page || campaign || source LIKE '%203.0.113.77%'") === 0);
  t("the rate-limit key is a hash", count("SELECT COUNT(*) n FROM login_attempts WHERE key ~ '^rl:clk:[0-9a-f]{16}$'") >= 1);
  t("a bad kind is 400, a wrong origin is 403, no origin is 403", (await post({ kind: "x", page: "/" })).status === 400 && (await post({ kind: "phone", page: "/" }, { origin: "https://evil.example" })).status === 403 && (await post({ kind: "phone", page: "/" }, { origin: "" })).status === 403);
  t("a page that is not a path is stored as /", (await post({ kind: "email", page: "//evil.example/x" })).status === 204 && db.prepare("SELECT page FROM click_events ORDER BY id DESC LIMIT 1").get().page === "/");
  t("a big body is 413 and broken JSON is 400", (await post({ kind: "phone", page: "/" + "a".repeat(2000) })).status === 413 && (await new Client().req("/api/track/click", { method: "POST", rawBody: "{nope" })).status === 400);
  t("GET is not allowed", (await new Client().req("/api/track/click")).status === 405);
  const limitN = Number(process.env.CLICK_RATE_PER_MIN) || 0;
  if (limitN > 0) {
    const codes = [];
    for (let i = 0; i < limitN + 8; i++) codes.push((await post({ kind: "phone", page: "/" }, { headers: { "x-forwarded-for": "203.0.113.99" } })).status);
    t("clicks past the per-minute limit get 429", codes.includes(429) && codes.filter((c) => c === 204).length <= limitN, JSON.stringify(codes.slice(-5)));
  } else console.log("SKIP  rate limit: set CLICK_RATE_PER_MIN on the server and in this script");
}

// ---- Campaigns report and ad spend
{
  const C = `${TAG}_rep`;
  const d = (n) => `2026-10-${String(n).padStart(2, "0")}T09:00:00Z`;
  mkLead({ campaign: C, source: "google", status: "won", deal: 10000, at: d(2) });
  mkLead({ campaign: C, source: "google", status: "won", deal: 15000, at: d(10) });
  mkLead({ campaign: C, source: "google", status: "lost", at: d(12) });
  mkLead({ campaign: C, source: "google", status: "new", at: d(20) });
  mkLead({ campaign: C, source: "google", status: "spam", at: d(21) });
  mkLead({ campaign: C, source: "google", status: "won", deal: 99999, at: "2026-09-20T09:00:00Z" });
  for (let i = 0; i < 10; i++) db.prepare("INSERT INTO click_events (kind, page, campaign, source, at) VALUES ('signup','/',?,?,?)").run(C, "google", d(5));
  db.prepare("INSERT INTO click_events (kind, page, campaign, source, at) VALUES ('phone','/',?,?,?)").run(C, "google", "2026-09-05T09:00:00Z");

  const sp = (body, c = E) => c.req("/api/admin/campaigns/spend", { method: "POST", body });
  let r = await sp({ campaign: C.toUpperCase(), source: "Google", month: "2026-10", amount: 3000 });
  t("spend saves; names are lower-cased", r.status === 200 && r.json.data.campaign === C && r.json.data.source === "google" && r.json.data.month === "2026-10");
  r = await sp({ campaign: C, source: "google", month: "2026-10", amount: 5000 });
  t("saving the same campaign, source and month replaces the amount", r.status === 200 && count("SELECT COUNT(*) n FROM ad_spend WHERE campaign = ?", C) === 1 && count("SELECT amount n FROM ad_spend WHERE campaign = ?", C) === 5000);
  const second = (await sp({ campaign: C, source: "google", month: "2026-09", amount: 1000 })).json.data.id;
  t("spend input is checked", (await sp({ campaign: C, source: "google", month: "2026-13", amount: 1 })).status === 400 && (await sp({ campaign: C, source: "google", month: "2026-10", amount: -1 })).status === 400 && (await sp({ campaign: "", source: "g", month: "2026-10", amount: 1 })).status === 400 && (await sp({ campaign: C, source: "g", month: "2026-10", amount: 1.5 })).status === 400);
  t("spend changes are in the audit log", count("SELECT COUNT(*) n FROM audit_log WHERE action = 'campaigns.spend' AND summary LIKE ?", `%${C}%`) >= 3);

  let rep = (await V.req("/api/admin/campaigns?from=2026-10-01&to=2026-10-31")).json.data;
  let row = rep.rows.find((x) => x.campaign === C && x.source === "google");
  t("report: clicks, leads (spam left out), won and value for October", row && row.clicks === 10 && row.leads === 4 && row.won === 2 && row.revenue === 25000, JSON.stringify(row));
  t("report: spend, cost per lead and return", row.spend === 5000 && row.cost_per_lead === 1250 && row.return_on_spend === 5, JSON.stringify(row));
  t("report: totals add up", rep.total.leads >= 4 && rep.total.spend >= 5000 && rep.clicks_by_kind.signup >= 10);
  rep = (await V.req("/api/admin/campaigns?from=2026-09-01&to=2026-10-31")).json.data;
  row = rep.rows.find((x) => x.campaign === C);
  t("report: a wider range adds September (leads, clicks, spend)", row.leads === 5 && row.clicks === 11 && row.spend === 6000 && row.revenue === 124999, JSON.stringify(row));
  rep = (await V.req("/api/admin/campaigns?from=2026-10-15&to=2026-10-31")).json.data;
  row = rep.rows.find((x) => x.campaign === C);
  t("report: a part of a month counts the whole month of spend, but only the days of leads", row.leads === 1 && row.spend === 5000 && row.clicks === 0);
  t("report: reversed or bad dates still answer", (await V.req("/api/admin/campaigns?from=2026-10-31&to=2026-10-01")).status === 200 && (await V.req("/api/admin/campaigns?from=zzz")).status === 200);
  rep = (await V.req("/api/admin/campaigns?from=2025-01-01&to=2025-01-31")).json.data;
  t("report: a range with no spend has no return figure", !rep.rows.some((x) => x.campaign === C) && rep.total.spend === 0 && rep.total.return_on_spend === null);

  t("viewer cannot delete spend; editor can", (await V.req(`/api/admin/campaigns/spend/${second}`, { method: "DELETE" })).status === 403 && (await E.req(`/api/admin/campaigns/spend/${second}`, { method: "DELETE" })).status === 200 && (await E.req(`/api/admin/campaigns/spend/${second}`, { method: "DELETE" })).status === 404);
  t("the spend list shows what was entered", ((await V.req("/api/admin/campaigns/spend")).json.data ?? []).some((x) => x.campaign === C && x.amount === 5000));
}

// ---- clean up the sample rows made here
db.prepare("DELETE FROM form_submissions WHERE email LIKE ? OR name LIKE ? OR campaign LIKE ?").run(`${TAG}%`, `%${TAG}`, `${TAG}%`);
db.prepare("DELETE FROM click_events WHERE campaign LIKE ? OR at > now() - interval '10 minutes'").run(`${TAG}%`);
db.prepare("DELETE FROM ad_spend WHERE campaign LIKE ?").run(`${TAG}%`);
db.prepare("DELETE FROM login_attempts WHERE key LIKE 'rl:clk:%'").run();

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
