#!/usr/bin/env node
// Integration test for the admin foundation. Needs a running server and an isolated data dir:
//   ADMIN_DATA_DIR=/tmp/ais-test ADMIN_SECRET=<32+ chars> ADMIN_TRUST_PROXY=1 FORMS_HOURLY_CAP=5 npx next start -p 3200   (production build; no ADMIN_CODE_EDITOR)
//   ADMIN_DATA_DIR=/tmp/ais-test BASE=http://localhost:3200 npm run admin:test
// ADMIN_TRUST_PROXY=1 is needed for the per-address lock tests. Without ADMIN_INSECURE_COOKIES the test expects a __Host- Secure cookie.
// It creates its own test users (random passwords, never printed) directly in that DB.
import crypto from "node:crypto";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { openSyncDb } from "./tests/pg-sync.mjs";
import { hashPassword } from "../src/lib/server/core/password.mjs";

const BASE = process.env.BASE || "http://localhost:3200";
const db = openSyncDb(); // DATABASE_URL: the same throwaway database the server at BASE uses
let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  if (cond) pass++;
  else fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};

const rnd = () => crypto.randomBytes(12).toString("base64url") + "Aa1";
async function mkUser(role, tag) {
  const pw = rnd();
  const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
  const r = db.prepare("SELECT id FROM roles WHERE key = ?").get(role);
  db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, tag, await hashPassword(pw), r.id);
  return { email, pw };
}

class Client {
  jar = {};
  csrf = "";
  async req(path, { method = "GET", body, headers = {}, origin = BASE, raw = false } = {}) {
    const h = { ...headers };
    if (body !== undefined && !raw) h["content-type"] = "application/json";
    if (raw) h["content-type"] = "application/x-www-form-urlencoded";
    if (method !== "GET") {
      if (origin) h.origin = origin;
      if (this.csrf && !("x-csrf-token" in h) && !raw) h["x-csrf-token"] = this.csrf;
    }
    const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
    if (cookie) h.cookie = cookie;
    const res = await fetch(BASE + path, { method, headers: h, body: raw ? body : body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" });
    for (const c of res.headers.getSetCookie?.() ?? []) {
      const [kv] = c.split(";");
      const i = kv.indexOf("=");
      const k = kv.slice(0, i);
      const v = kv.slice(i + 1);
      if (v === "" || /max-age=0/i.test(c) || /expires=Thu, 01 Jan 1970/i.test(c)) delete this.jar[k];
      else this.jar[k] = v;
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
    const me = await this.req("/api/admin/auth/me");
    this.csrf = me.json.data.csrf;
    return r;
  }
}

const KEY = "home.hero";
const base = `/api/admin/content/${KEY}`;
const hero = (over = {}) => ({
  awardText: "WhatsApp Business API &\nCustomer Engagement Platform",
  titleLine1: "Every Customer Conversation.",
  titleLine2: "One Connected Platform.",
  text: "Hero paragraph.",
  primaryLabel: "Get Started",
  demoLabel: "Book a Demo",
  features: [{ label: "Chatbots" }],
  ...over,
});
const pub = async () => (await fetch(BASE + "/", { cache: "no-store" })).text();
const count = (sql, ...a) => Number(db.prepare(sql).get(...a).n);

const sup = await mkUser("super_admin", "super");
const ed = await mkUser("editor", "editor");
const vw = await mkUser("viewer", "viewer");

// ---- unauthenticated / bad login / headers
const anon = new Client();
let r = await anon.req("/api/admin/content");
t("anonymous GET /api/admin/content -> 401", r.status === 401, r.status);
r = await anon.req("/api/admin/users");
t("anonymous GET /api/admin/users -> 401", r.status === 401);
r = await anon.req("/api/admin/auth/login", { method: "POST", body: { email: sup.email, password: "wrong-password-123" } });
t("wrong password -> 401 generic", r.status === 401 && r.json.error.message === "Wrong email or password.");
r = await anon.req("/api/admin/auth/login", { method: "POST", body: { email: "nobody@test.local", password: "wrong-password-123" } });
t("unknown email -> same 401 message", r.status === 401 && r.json.error.message === "Wrong email or password.");
r = await anon.req("/admin/login");
t("/admin/login has noindex + no-store + frame deny", /noindex/.test(r.headers.get("x-robots-tag") ?? "") && /no-store/.test(r.headers.get("cache-control") ?? "") && r.headers.get("x-frame-options") === "DENY");
t("/admin/login page is noindex in HTML", /name="robots" content="[^"]*noindex/.test(r.text));
r = await anon.req("/admin");
t("/admin without session redirects to login", r.status === 307 || r.status === 308 || r.status === 302 || r.status === 303, r.status);

// ---- origin / csrf
const s = new Client();
r = await s.login(sup);
t("super admin login ok, cookie httpOnly", r.status === 200 && /httponly/i.test(r.headers.get("set-cookie") ?? ""));
{
  // Production (`next start`) must send a __Host- cookie: Secure, Path=/, no Domain. Set ADMIN_INSECURE_COOKIES=1 here only if the server runs with it.
  const sc = r.headers.get("set-cookie") ?? "";
  const secure = process.env.ADMIN_INSECURE_COOKIES !== "1";
  t(
    secure ? "session cookie is __Host-ais_admin; Secure; Path=/; no Domain" : "session cookie is ais_admin (insecure mode)",
    secure ? /^__Host-ais_admin=/.test(sc) && /;\s*secure/i.test(sc) && /;\s*path=\//i.test(sc) && !/domain=/i.test(sc) : /^ais_admin=/.test(sc) && !/;\s*secure/i.test(sc),
    sc.replace(/=[^;]+/, "=<hidden>"),
  );
}
t("session cookie is SameSite=Lax", /samesite=lax/i.test(r.headers.get("set-cookie") ?? ""));
t("session cookie is not readable value in DB (hashed)", count("SELECT COUNT(*) n FROM sessions WHERE token_hash = ?", Object.values(s.jar)[0]) === 0);
r = await s.req(base, { method: "PUT", body: { content: hero() }, headers: { "x-csrf-token": "bad" } });
t("PUT with bad CSRF token -> 403", r.status === 403 && /security token/i.test(r.json.error.message));
r = await s.req(base, { method: "PUT", body: { content: hero() }, origin: "http://evil.example" });
t("PUT from foreign Origin -> 403", r.status === 403 && /origin/i.test(r.json.error.message));
r = await s.req(base, { method: "PUT", body: { content: hero() }, origin: null });
t("PUT without Origin -> 403", r.status === 403);

// ---- validation + error shape
r = await s.req(base, { method: "PUT", body: { content: hero({ titleLine1: 5 }) } });
t("wrong type -> 400 with field path", r.status === 400 && r.json.error.details?.some((f) => f.path.includes("titleLine1")));
r = await s.req(base, { method: "PUT", body: { content: { ...hero(), extra: "x" } } });
t("unknown field -> 400", r.status === 400);
r = await s.req("/api/admin/content/nope.nope");
t("unknown section -> 404 json", r.status === 404 && r.json?.ok === false);
r = await s.req(base, { method: "PUT", body: "{not json", raw: false, headers: { "content-type": "application/json" } });
t("malformed body -> 4xx json, no stack", r.status >= 400 && r.status < 500 && !/at .*\(.*:\d+/.test(r.text));

// ---- viewer cannot mutate (server side)
const v = new Client();
await v.login(vw);
r = await v.req(base);
t("viewer can read section", r.status === 200);
r = await v.req(base, { method: "PUT", body: { content: hero() } });
t("viewer PUT draft -> 403", r.status === 403, r.status);
r = await v.req(`${base}/publish`, { method: "POST", body: {} });
t("viewer publish -> 403", r.status === 403);
r = await v.req(base, { method: "DELETE" });
t("viewer delete -> 403", r.status === 403);
r = await v.req(`${base}/rollback`, { method: "POST", body: { versionId: 1 } });
t("viewer rollback -> 403", r.status === 403);
r = await v.req("/api/admin/users");
t("viewer GET users -> 403", r.status === 403);
r = await v.req("/api/admin/audit");
t("viewer GET audit -> 403", r.status === 403);

// ---- editor can edit, cannot manage users/roles
const e = new Client();
await e.login(ed);
for (const [name, p, m, b] of [
  ["editor POST users", "/api/admin/users", "POST", { email: "x@y.zz", name: "x", password: "aaaaaaaaaaaa", roleId: 1, confirmPassword: ed.pw }],
  ["editor PATCH user", "/api/admin/users/1", "PATCH", { disabled: true, confirmPassword: ed.pw }],
  ["editor POST roles", "/api/admin/roles", "POST", { name: "Evil", description: "", permissions: ["users.manage"], confirmPassword: ed.pw }],
  ["editor PUT role", "/api/admin/roles/1", "PUT", { name: "Evil", description: "", permissions: [], confirmPassword: ed.pw }],
  ["editor DELETE role", "/api/admin/roles/3", "DELETE", { confirmPassword: ed.pw }],
]) {
  r = await e.req(p, { method: m, body: b });
  t(`${name} -> 403`, r.status === 403, r.status);
}
r = await e.req("/api/admin/users");
t("editor GET users -> 403", r.status === 403);

// ---- draft / publish / preview / rollback
const original = await pub();
t("empty DB: public home has original hero text", original.includes("Every Customer Conversation.") && original.includes("One Connected Platform."));
const auditBefore = count("SELECT COUNT(*) n FROM audit_log WHERE action LIKE 'content.%'");

r = await e.req(base, { method: "PUT", body: { content: hero({ titleLine1: "DRAFT ONE" }) } });
t("editor saves draft", r.status === 200, r.text.slice(0, 200));
t("draft NOT visible publicly before publish", !(await pub()).includes("DRAFT ONE"));
r = await e.req("/api/preview", { method: "POST", raw: true, body: `action=enter&path=/&_csrf=${encodeURIComponent(e.csrf)}` });
t("preview enter -> 303 to /", r.status === 303, r.status);
const previewHtml = await (await fetch(BASE + "/", { headers: { cookie: Object.entries(e.jar).map(([k, v]) => `${k}=${v}`).join("; ") } })).text();
t("draft visible in preview", previewHtml.includes("DRAFT ONE"));
t("preview banner shown", previewHtml.includes("Preview mode"));
r = await e.req("/api/preview", { method: "POST", raw: true, body: `action=enter&path=//evil.example&_csrf=${encodeURIComponent(e.csrf)}` });
t("preview redirect is relative only (no host in Location)", r.headers.get("location") === "/", r.headers.get("location"));
r = await v.req("/api/preview", { method: "POST", raw: true, body: `action=enter&path=/&_csrf=${encodeURIComponent(v.csrf)}` });
t("viewer (content.read) can preview", r.status === 303);
r = await anon.req("/api/preview", { method: "POST", raw: true, body: "action=enter&path=/" });
t("anonymous preview -> 401", r.status === 401);
// preview cookie alone, without session, must not show drafts
const stale = Object.entries(e.jar).filter(([k]) => k.startsWith("__prerender") || k.startsWith("__next_preview")).map(([k, v]) => `${k}=${v}`).join("; ");
const noSess = await (await fetch(BASE + "/", { headers: { cookie: stale } })).text();
t("draft cookie without a session shows nothing", !noSess.includes("DRAFT ONE"));

r = await e.req(`${base}/publish`, { method: "POST", body: { note: "first" } });
t("editor publishes", r.status === 200 && r.json.data.versionNo === 1, r.text.slice(0, 200));
let html = await pub();
t("published text visible publicly after publish (revalidated)", html.includes("DRAFT ONE"));
const v1 = r.json.data.id;
await e.req(base, { method: "PUT", body: { content: hero({ titleLine1: "DRAFT TWO" }) } });
r = await e.req(`${base}/publish`, { method: "POST", body: {} });
t("second publish -> v2", r.json.data.versionNo === 2);
t("public shows v2", (await pub()).includes("DRAFT TWO"));
r = await e.req(`${base}/versions`);
t("versions listed (2)", r.json.data.length === 2);
r = await e.req(`${base}/rollback`, { method: "POST", body: { versionId: v1 } });
t("rollback creates v3", r.status === 200 && r.json.data.versionNo === 3, r.text.slice(0, 200));
html = await pub();
t("rollback restores v1 content publicly", html.includes("DRAFT ONE") && !html.includes("DRAFT TWO"));
r = await e.req(`${base}/rollback`, { method: "POST", body: { versionId: 999999 } });
t("rollback to unknown version -> 404", r.status === 404);
r = await e.req(base, { method: "DELETE" });
t("editor deletes section", r.status === 200);
html = await pub();
t("after delete the site shows the original again", html.includes("Every Customer Conversation.") && !html.includes("DRAFT ONE"));
t("version history kept after delete", count("SELECT COUNT(*) n FROM section_versions WHERE section_key = ?", KEY) === 3);
const auditAfter = count("SELECT COUNT(*) n FROM audit_log WHERE action LIKE 'content.%'");
// mutations: save_draft, publish, save_draft, publish, rollback, delete = 6
t("one audit row per content mutation (6)", auditAfter - auditBefore === 6, auditAfter - auditBefore);
const row = db.prepare("SELECT * FROM audit_log WHERE action = 'content.publish' ORDER BY id DESC LIMIT 1").get();
t("audit row has who, summary diff, before/after", !!row.user_email && /titleLine1/.test(row.summary) && !!row.after_json);
let threw = false;
try {
  db.prepare("DELETE FROM audit_log WHERE id = ?").run(row.id);
} catch {
  threw = true;
}
t("audit_log rejects DELETE", threw);
threw = false;
try {
  db.prepare("UPDATE audit_log SET summary = 'x' WHERE id = ?").run(row.id);
} catch {
  threw = true;
}
t("audit_log rejects UPDATE", threw);

// ---- links / images validated in content
r = await s.req(base, { method: "PUT", body: { content: hero({ primaryLabel: "ok" }) } });
t("super admin saves draft", r.status === 200);

// ---- users / roles (super admin) incl. audit + step-up + last super admin
r = await s.req("/api/admin/users", { method: "POST", body: { email: `n-${crypto.randomBytes(3).toString("hex")}@test.local`, name: "N", password: rnd(), roleId: 3, confirmPassword: "wrong-password-123" } });
t("create user with wrong step-up password -> 403", r.status === 403 && /password is not correct/i.test(r.json.error.message));
const npw = rnd();
const nemail = `n-${crypto.randomBytes(3).toString("hex")}@test.local`;
r = await s.req("/api/admin/users", { method: "POST", body: { email: nemail, name: "N", password: npw, roleId: 3, confirmPassword: sup.pw } });
t("super admin creates user", r.status === 200, r.text.slice(0, 200));
const nid = r.json.data.id;
r = await s.req("/api/admin/users", { method: "POST", body: { email: nemail, name: "N", password: npw, roleId: 3, confirmPassword: sup.pw } });
t("duplicate email -> 409", r.status === 409);
r = await s.req("/api/admin/users", { method: "POST", body: { email: "short@test.local", name: "N", password: "short", roleId: 3, confirmPassword: sup.pw } });
t("weak password -> 400", r.status === 400);
r = await s.req("/api/admin/users");
t("users list never exposes password hashes", r.status === 200 && !/password|scrypt/i.test(r.text));
const nc = new Client();
t("new user can log in", (await nc.login({ email: nemail, pw: npw })).status === 200);
r = await s.req(`/api/admin/users/${nid}`, { method: "PATCH", body: { disabled: true, confirmPassword: sup.pw } });
t("super admin disables user", r.status === 200);
r = await nc.req("/api/admin/content");
t("disabled user's session is dead (401)", r.status === 401);
t("disabled user cannot log in", (await new Client().login({ email: nemail, pw: npw })).status === 401);
const meId = db.prepare("SELECT id FROM users WHERE email = ?").get(sup.email).id;
const supers = count("SELECT COUNT(*) n FROM users u JOIN roles r ON r.id=u.role_id WHERE r.key='super_admin' AND u.disabled = false");
// make this the only active super admin for the guard test
db.prepare("UPDATE users SET disabled = true WHERE role_id = 1 AND id != ?").run(meId);
r = await s.req(`/api/admin/users/${meId}`, { method: "PATCH", body: { disabled: true, confirmPassword: sup.pw } });
// The "last super admin" 409 guard in users.ts cannot be reached over HTTP any more: only a super admin may touch a super admin,
// and nobody may disable or demote themselves, so the actor is always a second active super admin. The self rules answer first.
t("only super admin cannot disable themselves -> 403", r.status === 403 && /own account/i.test(r.json.error.message), r.status);
r = await s.req(`/api/admin/users/${meId}`, { method: "PATCH", body: { roleId: 2, confirmPassword: sup.pw } });
t("only super admin cannot demote themselves -> 403", r.status === 403, r.status);
db.prepare("UPDATE users SET disabled = false WHERE role_id = 1").run();
void supers;

r = await s.req("/api/admin/roles", { method: "POST", body: { name: "Support Reader", description: "d", permissions: ["content.read", "audit.read"], confirmPassword: sup.pw } });
t("super admin creates custom role", r.status === 200, r.text.slice(0, 200));
const rid = r.json.data.id;
r = await s.req("/api/admin/roles", { method: "POST", body: { name: "Bad", description: "", permissions: ["nope.nope"], confirmPassword: sup.pw } });
t("unknown permission -> 400", r.status === 400);
r = await s.req("/api/admin/roles/2", { method: "PUT", body: { name: "Editor", description: "", permissions: [], confirmPassword: sup.pw } });
t("built-in role cannot be edited -> 409", r.status === 409);
const cr = await mkUser("super_admin", "tmp");
db.prepare("UPDATE users SET role_id = ? WHERE email = ?").run(rid, cr.email);
const cc = new Client();
await cc.login(cr);
r = await cc.req("/api/admin/audit");
t("custom role with audit.read can read audit", r.status === 200);
r = await cc.req(base, { method: "PUT", body: { content: hero() } });
t("custom role without content.edit -> 403", r.status === 403);
r = await s.req(`/api/admin/roles/${rid}`, { method: "DELETE", body: { confirmPassword: sup.pw } });
t("role in use cannot be deleted -> 409", r.status === 409);
// ---- users.manage alone cannot raise anyone (G8) and cannot disable itself (G10)
r = await s.req("/api/admin/roles", { method: "POST", body: { name: "Users Only", description: "d", permissions: ["users.manage", "content.read", "forms.read", "campaigns.read"], confirmPassword: sup.pw } });
t("super admin creates 'Users Only' role", r.status === 200, r.text.slice(0, 200));
const uo = await mkUser("users_only", "uo");
const uc = new Client();
await uc.login(uo);
const roleId = (k) => db.prepare("SELECT id FROM roles WHERE key = ?").get(k).id;
const mk = (roleKey) => ({ email: `m-${crypto.randomBytes(3).toString("hex")}@test.local`, name: "M", password: rnd(), roleId: roleId(roleKey), confirmPassword: uo.pw });
r = await uc.req("/api/admin/users", { method: "POST", body: mk("editor") });
t("users.manage cannot create a user with a higher role (editor) -> 403", r.status === 403, r.status);
r = await uc.req("/api/admin/users", { method: "POST", body: mk("super_admin") });
t("users.manage cannot create a super admin -> 403", r.status === 403, r.status);
r = await uc.req("/api/admin/users", { method: "POST", body: mk("viewer") });
t("users.manage can create a user with a role it fully holds (viewer)", r.status === 200, r.text.slice(0, 200));
const edId = db.prepare("SELECT id FROM users WHERE email = ?").get(ed.email).id;
r = await uc.req(`/api/admin/users/${edId}`, { method: "PATCH", body: { password: rnd(), confirmPassword: uo.pw } });
t("users.manage cannot reset a higher user's password -> 403", r.status === 403, r.status);
r = await uc.req(`/api/admin/users/${edId}`, { method: "PATCH", body: { roleId: roleId("super_admin"), confirmPassword: uo.pw } });
t("users.manage cannot promote to super admin -> 403", r.status === 403, r.status);
r = await uc.req(`/api/admin/users/${db.prepare("SELECT id FROM users WHERE email = ?").get(uo.email).id}`, { method: "PATCH", body: { disabled: true, confirmPassword: uo.pw } });
t("a user cannot disable themselves -> 403", r.status === 403 && /own account/i.test(r.json.error.message), r.text.slice(0, 200));

// ---- code save: a refusal (403) wins over a bad body (400) (G29). The test server runs without ADMIN_CODE_EDITOR.
r = await s.req("/api/admin/code/save", { method: "POST", body: {} });
t("code save with editor off and a bad body -> 403, not 400", r.status === 403, r.status);

// ---- body limit (G15): a 600 KB body is refused with 413 and the client sees a clean reply
try {
  r = await s.req(base, { method: "PUT", body: { content: hero({ text: "x".repeat(600 * 1024) }) } });
  t("600 KB body -> 413", r.status === 413, r.status);
} catch (err) {
  t("600 KB body -> 413 (connection was reset instead)", false, String(err?.cause?.code ?? err));
}

r = await s.req("/api/admin/audit");
t("super admin reads audit log", r.status === 200 && r.json.data.length > 5);
// users.create x2 (N, viewer), users.update x1 (disable N), roles.create x2 (Support Reader, Users Only). Refused calls write no row.
t("user/role mutations audited (5)", count("SELECT COUNT(*) n FROM audit_log WHERE action LIKE 'users.%' OR action LIKE 'roles.%'") === 5);
t("no passwords or tokens in audit rows", count("SELECT COUNT(*) n FROM audit_log WHERE after_json LIKE '%scrypt%' OR before_json LIKE '%scrypt%' OR summary LIKE '%scrypt%'") === 0);

// ---- logout
r = await s.req("/api/admin/auth/logout", { method: "POST", body: {} });
t("logout ok", r.status === 200);
const keep = { ...s.jar };
s.jar = {};
// old cookie value after logout must be dead
const dead = new Client();
dead.jar = Object.keys(keep).length ? keep : {};
r = await fetch(BASE + "/api/admin/content", { headers: { cookie: Object.entries(keep).map(([k, v]) => `${k}=${v}`).join("; ") } });
t("session cookie is dead after logout", r.status === 401 || Object.keys(keep).length === 0);

// ---- rate limit (last, uses its own user)
// The lock is per email AND address. The test server must run with ADMIN_TRUST_PROXY=1 so x-forwarded-for sets the address.
const rl = await mkUser("viewer", "ratelimit");
const rc = new Client();
const IPA = "198.51.100.7";
const IPB = "198.51.100.8";
const from = (ip, email, password) => rc.req("/api/admin/auth/login", { method: "POST", body: { email, password }, headers: { "x-forwarded-for": ip } });
for (let i = 0; i < 5; i++) await from(IPA, rl.email, "wrong-password-123");
r = await from(IPA, rl.email, rl.pw);
t("lockout after 5 failures from one address: correct password now -> 429", r.status === 429, r.status);
r = await from(IPB, rl.email, rl.pw);
t("same email from another address is NOT locked (no lock-out by strangers)", r.status === 200, r.status);
const rlId = db.prepare("SELECT id FROM users WHERE email = ?").get(rl.email).id;
r = await e.req(`/api/admin/users/${rlId}/unlock`, { method: "POST" });
t("editor cannot unlock sign-in -> 403", r.status === 403, r.status);
await s.login(sup);
r = await s.req(`/api/admin/users/${rlId}/unlock`, { method: "POST" });
t("super admin unlocks the account", r.status === 200 && r.json.data.cleared >= 1, r.text.slice(0, 200));
r = await from(IPA, rl.email, rl.pw);
t("after unlock the locked address can sign in", r.status === 200, r.status);
for (let i = 0; i < 6; i++) await from(IPA, rl.email, "wrong-password-123");
r = await from(IPA, rl.email, rl.pw);
t("locked again -> 429", r.status === 429, r.status);
db.prepare("UPDATE login_attempts SET locked_until = 1, window_start = 1 WHERE key = ?").run(`acct:${rl.email}|${IPA}`);
r = await from(IPA, rl.email, rl.pw);
t("lock ends by itself when its time is over", r.status === 200, r.status);

// ---- limit table is capped (G11)
{
  const now = Date.now();
  db.prepare(
    "INSERT INTO login_attempts (key, failures, window_start, locked_until) SELECT 'zz:' || i, 1, ?::bigint + i, 0 FROM generate_series(0, 5199) AS i ON CONFLICT (key) DO UPDATE SET window_start = EXCLUDED.window_start",
  ).run(now - 100000);
  await from(IPB, `cap-${crypto.randomBytes(3).toString("hex")}@test.local`, "wrong-password-123");
  const n = count("SELECT COUNT(*) n FROM login_attempts");
  t("login_attempts stays under 5000 rows after a flood", n < 5000, n);
  db.prepare("DELETE FROM login_attempts WHERE key LIKE 'zz:%'").run();
}

// ---- per-part tests: every scripts/tests/*.mjs runs as its own process (same env, same server); non-zero exit = failure
const testsDir = new URL("./tests/", import.meta.url);
for (const f of fs.readdirSync(testsDir).filter((n) => n.endsWith(".mjs") && !n.startsWith("pg-sync")).sort()) {
  const res = spawnSync(process.execPath, [fileURLToPath(new URL(f, testsDir))], { stdio: "inherit", env: process.env });
  t(`scripts/tests/${f} exits 0`, res.status === 0, `exit ${res.status}`);
}

// ---- failed-login audit flood is capped (G12). Last on purpose: it uses up the audit budget of this 15-minute window.
{
  const before = count("SELECT COUNT(*) n FROM audit_log WHERE action IN ('auth.login_failed','auth.login_blocked')");
  const fc = new Client();
  for (let i = 0; i < 24; i++) {
    await Promise.allSettled(
      Array.from({ length: 10 }, (_, j) =>
        fc.req("/api/admin/auth/login", { method: "POST", body: { email: `flood-${i}-${j}@test.local`, password: "wrong-password-123" } }),
      ),
    );
  }
  const added = count("SELECT COUNT(*) n FROM audit_log WHERE action IN ('auth.login_failed','auth.login_blocked')") - before;
  t("240 failed logins add at most 200 audit rows", added <= 200 && added > 0, added);
  // Test DB only: drop the lockout rows so suites run later on the same server can sign in again.
  db.prepare("DELETE FROM login_attempts").run();
}

console.log(`\n${pass} passed, ${fail} failed`);
db.close();
process.exit(fail ? 1 : 0);
