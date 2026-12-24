#!/usr/bin/env node
// Phase 4 security tests. Offline part: env validation. HTTP part (only when BASE is set): query/param validation, safe errors,
// DB-backed API rate limit, logout on every device, own password change revokes sessions.
//   node scripts/tests/sec.mjs                                     (offline only)
//   DATABASE_URL=<test db> BASE=http://localhost:3200 node scripts/tests/sec.mjs   (server started with ADMIN_TRUST_PROXY=1)
// Makes its own test user with a random password (never printed).
import crypto from "node:crypto";
import { checkEnv } from "../../src/lib/server/core/envcheck.mjs";

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + String(extra).slice(0, 300)}`);
};

// ---------- env validation (offline)
{
  const good = { DATABASE_URL: "postgresql://u@h/db", ADMIN_SECRET: "x".repeat(32) };
  t("env: a minimal good config passes", checkEnv(good).errors.length === 0);
  t("env: missing DATABASE_URL and short ADMIN_SECRET are errors", checkEnv({ ADMIN_SECRET: "short" }).errors.length === 2);
  t("env: a mysql URL is refused", checkEnv({ ...good, DATABASE_URL: "mysql://x" }).errors.some((e) => e.startsWith("DATABASE_URL")));
  t("env: half the mail settings is an error", checkEnv({ ...good, RESEND_API_KEY: "re_x" }).errors.some((e) => e.includes("missing: LEAD_FROM, LEAD_NOTIFY_TO")));
  t("env: bad recipient is an error", checkEnv({ ...good, RESEND_API_KEY: "re_x", LEAD_FROM: "a@b.co", LEAD_NOTIFY_TO: "not-an-email" }).errors.length === 1);
  t("env: code editor in production is an error", checkEnv({ ...good, NODE_ENV: "production", ADMIN_CODE_EDITOR: "1" }).errors.length === 1);
  t("env: flags must be 0 or 1", checkEnv({ ...good, ADMIN_TRUST_PROXY: "yes" }).errors.length === 1);
  const secret = "s3cr3t-value-that-must-not-leak-000";
  const msgs = [...checkEnv({ DATABASE_URL: secret, ADMIN_SECRET: "short-" + secret.slice(0, 5) }).errors].join(" ");
  t("env: messages never contain the values", !msgs.includes(secret) && !msgs.includes("short-"));
  t("env: production warns about proxy and mail", checkEnv({ ...good, NODE_ENV: "production" }).warnings.length === 2);
}

const BASE = process.env.BASE;
if (BASE) {
  const { openSyncDb } = await import("./pg-sync.mjs");
  const { hashPassword } = await import("../../src/lib/server/core/password.mjs");
  const db = openSyncDb();
  const ip = `10.77.${crypto.randomInt(0, 255)}.${crypto.randomInt(1, 255)}`;

  class C {
    jar = {};
    csrf = "";
    async req(p, { method = "GET", body, headers = {} } = {}) {
      const h = { "x-forwarded-for": ip, ...headers };
      if (body !== undefined) h["content-type"] = "application/json";
      if (method !== "GET") {
        h.origin = BASE;
        if (this.csrf && !("x-csrf-token" in h)) h["x-csrf-token"] = this.csrf;
      }
      const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
      if (cookie) h.cookie = cookie;
      const res = await fetch(BASE + p, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" });
      for (const c of res.headers.getSetCookie?.() ?? []) {
        const [kv] = c.split(";");
        const i = kv.indexOf("=");
        if (kv.slice(i + 1) === "" || /max-age=0/i.test(c) || /expires=Thu, 01 Jan 1970/i.test(c)) delete this.jar[kv.slice(0, i)];
        else this.jar[kv.slice(0, i)] = kv.slice(i + 1);
      }
      const text = await res.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch {}
      return { status: res.status, json, text };
    }
    async login(email, password) {
      const r = await this.req("/api/admin/auth/login", { method: "POST", body: { email, password } });
      if (r.status === 200) this.csrf = (await this.req("/api/admin/auth/me")).json?.data?.csrf ?? "";
      return r;
    }
  }

  const pw = crypto.randomBytes(12).toString("base64url") + "Aa1!";
  const email = `sec-${crypto.randomBytes(3).toString("hex")}@test.local`;
  const role = db.prepare("SELECT id FROM roles WHERE key = ?").get("editor");
  db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, "sec", await hashPassword(pw), role.id);
  const uid = db.prepare("SELECT id FROM users WHERE email = ?").get(email).id;
  const sessions = () => Number(db.prepare("SELECT COUNT(*) n FROM sessions WHERE user_id = ?").get(uid).n);

  const a = new C();
  const b = new C();
  t("login on two devices", (await a.login(email, pw)).status === 200 && (await b.login(email, pw)).status === 200 && sessions() === 2, sessions());
  t("CSRF token is served to the signed-in user", a.csrf.length >= 32);

  // validation and safe errors
  const q = await a.req("/api/admin/forms?limit=abc");
  t("bad query value -> 400 with field details", q.status === 400 && q.json?.error?.details?.some((d) => d.path === "limit"), q.text);
  const q2 = await a.req("/api/admin/forms?limit=999999");
  t("query over the max -> 400", q2.status === 400);
  const p = await a.req("/api/admin/forms/abc");
  t("bad id in the address -> 400", p.status === 400, p.text);
  const ok = await a.req("/api/admin/forms?limit=5&form=contact");
  t("good query still works", ok.status === 200 && Array.isArray(ok.json?.data));
  const bad = await a.req("/api/admin/users", { method: "POST", body: { nope: 1 } });
  t("no permission -> 403 before the body is read", bad.status === 403);
  const junk = await a.req("/api/admin/auth/password", { method: "POST", body: { currentPassword: pw, newPassword: "x", extra: 1 } });
  t("unknown body field -> 400", junk.status === 400 && junk.json?.error?.details?.some((d) => d.path === "extra"));
  t("error bodies carry no stack trace", ![q, p, junk].some((r) => /\bat\s+\S+\s+\(|node_modules|\.ts:\d+/.test(r.text)));
  const noCsrf = await a.req("/api/admin/auth/logout-all", { method: "POST", headers: { "x-csrf-token": "wrong" } });
  t("logout-all without the CSRF token -> 403", noCsrf.status === 403 && sessions() === 2);
  const tk = await fetch(`${BASE}/api/forms/token?form=nope`, { headers: { "x-forwarded-for": ip } });
  t("public token route validates its query", tk.status === 400);

  // own password change
  const wrong = await a.req("/api/admin/auth/password", { method: "POST", body: { currentPassword: "not-it-123", newPassword: "Another-Strong-Pass-9" } });
  t("password change with a wrong current password -> 403", wrong.status === 403);
  const weak = await a.req("/api/admin/auth/password", { method: "POST", body: { currentPassword: pw, newPassword: "short" } });
  t("weak new password -> 400", weak.status === 400);
  const pw2 = crypto.randomBytes(12).toString("base64url") + "Bb2!";
  const ch = await a.req("/api/admin/auth/password", { method: "POST", body: { currentPassword: pw, newPassword: pw2 } });
  t("password change -> 200 and every session ends", ch.status === 200 && sessions() === 0, `${ch.status} ${sessions()}`);
  t("the other device is signed out", (await b.req("/api/admin/auth/me")).status === 401);
  t("old password no longer works", (await new C().login(email, pw)).status === 401);
  const audit = db.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'users.change_password' AND target_id = ?").get(String(uid));
  t("password change is audited", Number(audit.n) === 1);

  // logout on every device
  const c1 = new C();
  const c2 = new C();
  await c1.login(email, pw2);
  await c2.login(email, pw2);
  const lo = await c1.req("/api/admin/auth/logout-all", { method: "POST" });
  t("logout-all ends both sessions", lo.status === 200 && lo.json?.data?.ended === 2 && sessions() === 0, lo.text);
  t("after logout-all the other device gets 401", (await c2.req("/api/admin/auth/me")).status === 401);

  // disable revokes (super admin path is tested in admin-test; here directly in the DB to show the check on every request)
  const c3 = new C();
  await c3.login(email, pw2);
  db.prepare("UPDATE users SET disabled = true WHERE id = ?").run(uid);
  t("a disabled user's session stops working on the next request", (await c3.req("/api/admin/auth/me")).status === 401 && sessions() === 0);

  // DB-backed rate limit on public routes (per address; needs ADMIN_TRUST_PROXY=1 on the server)
  const rip = `10.88.${crypto.randomInt(0, 255)}.${crypto.randomInt(1, 255)}`;
  const limitN = Number(process.env.API_RATE_PUBLIC_PER_MIN) || 120;
  const codes = [];
  for (let i = 0; i < limitN + 3; i += 20) {
    const batch = await Promise.all(Array.from({ length: Math.min(20, limitN + 3 - i) }, () => fetch(`${BASE}/api/forms/token?form=contact`, { headers: { "x-forwarded-for": rip } }).then((r) => r.status)));
    codes.push(...batch);
  }
  t("public route: requests past the limit get 429", codes.filter((c) => c === 200).length === limitN && codes.filter((c) => c === 429).length === 3, `${codes.filter((c) => c === 200).length} ok`);
  const other = await fetch(`${BASE}/api/forms/token?form=contact`, { headers: { "x-forwarded-for": ip } });
  t("another address is not limited", other.status === 200);
  const row = db.prepare("SELECT failures FROM login_attempts WHERE key = ?").get(`rl:pub:${rip}`);
  t("the counter lives in the database", Number(row?.failures) >= limitN);

  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM login_attempts WHERE key LIKE ?").run(`%${rip}%`);
}

console.log(`\nSUMMARY: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
