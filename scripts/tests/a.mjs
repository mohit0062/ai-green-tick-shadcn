#!/usr/bin/env node
// Part A test: public forms API, spam guards and the admin inbox API.
// Run: DATABASE_URL=<fresh test database> ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/a.mjs
// It starts its own `next dev` on port 3101 (set BASE to use a server you started yourself, with the same ADMIN_DATA_DIR,
// ADMIN_SECRET set and FORMS_HOURLY_CAP=5). Test users get random passwords that are never printed.
import crypto from "node:crypto";
import fs from "node:fs";
import { spawn } from "node:child_process";
import { openSyncDb } from "./pg-sync.mjs";
import { hashPassword } from "../../src/lib/server/core/password.mjs";

if (!process.env.ADMIN_DATA_DIR) {
  console.error("Set ADMIN_DATA_DIR to a temp folder (mktemp -d). This test must never touch ./data.");
  process.exit(2);
}
const PORT = 3101;
const BASE = process.env.BASE || `http://localhost:${PORT}`;
const CAP = 5;
const db = openSyncDb(); // DATABASE_URL: a throwaway database made with scripts/test-pg-db.mjs <name> --fresh + prisma migrate deploy

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let server = null;
const distDir = ".next-a-test";
function stop() {
  if (server) server.kill("SIGTERM");
  fs.rmSync(distDir, { recursive: true, force: true });
}
process.on("exit", stop);
process.on("SIGINT", () => process.exit(130));

async function startServer() {
  if (process.env.BASE) return;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", String(PORT)], {
    env: {
      ...process.env,
      NEXT_DIST_DIR: distDir,
      ADMIN_SECRET: crypto.randomBytes(24).toString("hex"),
      FORMS_HOURLY_CAP: String(CAP),
      NEXT_TELEMETRY_DISABLED: "1",
    },
    stdio: "ignore",
  });
  for (let i = 0; i < 90; i++) {
    try {
      const r = await fetch(`${BASE}/api/forms/token?form=contact`);
      if (r.status === 200) return;
    } catch {}
    await sleep(2000);
  }
  throw new Error("The test server did not start in time.");
}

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
  async req(p, { method = "GET", body, origin = BASE, headers = {} } = {}) {
    const h = { ...headers };
    if (body !== undefined) h["content-type"] = "application/json";
    if (method !== "GET") {
      if (origin) h.origin = origin;
      if (this.csrf && !("x-csrf-token" in h)) h["x-csrf-token"] = this.csrf;
    }
    const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
    if (cookie) h.cookie = cookie;
    const res = await fetch(BASE + p, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" });
    for (const c of res.headers.getSetCookie?.() ?? []) {
      const [kv] = c.split(";");
      const i = kv.indexOf("=");
      const k = kv.slice(0, i);
      const val = kv.slice(i + 1);
      if (val === "" || /max-age=0/i.test(c)) delete this.jar[k];
      else this.jar[k] = val;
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

const rows = (form) => db.prepare("SELECT COUNT(*) n FROM form_submissions WHERE form = ?").get(form).n;
const auditCount = () => db.prepare("SELECT COUNT(*) n FROM audit_log").get().n;

async function main() {
  await startServer();
  const pub = new Client();
  const token = async (form) => (await pub.req(`/api/forms/token?form=${form}`)).json.data.token;

  const contact = (over = {}, ft) => ({ name: "Asha", email: "asha@example.com", phone: "+91 98765 43210", country: "India", message: "Hello there", subscribe: true, hp: "", ft, ...over });
  const demo = (over = {}, ft) => ({
    fullName: "Ravi",
    workEmail: "ravi@example.com",
    phone: "+91 98765 43210",
    company: "Acme",
    website: "",
    industry: "Healthcare",
    goals: ["Shared team inbox"],
    apiStatus: "Not yet",
    hp: "",
    ft,
    ...over,
  });
  const post = (form, body) => pub.req(`/api/forms/${form}`, { method: "POST", body });

  // Token endpoint
  t("token for an unknown form is 400", (await pub.req("/api/forms/token?form=x")).status === 400);
  const fresh = await token("contact");
  t("token is issued", typeof fresh === "string" && fresh.includes("."));
  const fast = await post("contact", contact({}, fresh));
  t("a post made at once is refused (min fill time)", fast.status === 400 && /too fast/i.test(fast.json?.error?.message ?? ""), fast.text);
  const tc = await token("contact");
  const td = await token("demo");
  await sleep(3300);

  // Validation
  t("wrong form token is refused", (await post("demo", demo({}, tc))).status === 400);
  t("no token is refused", (await post("contact", contact({ ft: "none" }))).status === 400);
  const noName = await post("contact", contact({ name: "" }, tc));
  t("missing name is 400 with the field named", noName.status === 400 && noName.json?.error?.details?.some((d) => d.path === "name"), noName.text);
  t("bad email is 400", (await post("contact", contact({ email: "nope" }, tc))).status === 400);
  t("bad phone is 400", (await post("contact", contact({ phone: "abc" }, tc))).status === 400);
  t("unknown field is 400 (payload key limit)", (await post("contact", contact({ extra: "x" }, tc))).status === 400);
  t("country outside the list is 400", (await post("contact", contact({ country: "Mars" }, tc))).status === 400);
  t("message over 5000 characters is 400", (await post("contact", contact({ message: "x".repeat(5001) }, tc))).status === 400);
  t("demo: industry outside the list is 400", (await post("demo", demo({ industry: "Pirates" }, td))).status === 400);
  t("demo: website must be http(s)", (await post("demo", demo({ website: "javascript:alert(1)" }, td))).status === 400);
  t("a post with no Origin header is refused", (await pub.req("/api/forms/contact", { method: "POST", origin: "", body: contact({}, tc) })).status === 403);
  t("nothing was stored by the failed posts", rows("contact") === 0 && rows("demo") === 0);

  // Honeypot
  const a0 = auditCount();
  const hp = await post("contact", contact({ hp: "bot" }, tc));
  t("honeypot gets the normal answer", hp.status === 200 && hp.json?.data?.received === true);
  t("honeypot post is not stored", rows("contact") === 0);

  // Success
  const ok = await post("contact", contact({ email: "one@example.com" }, tc));
  t("valid contact post is stored", ok.status === 200 && ok.json?.data?.received === true && rows("contact") === 1, ok.text);
  t("the answer says only received", Object.keys(ok.json.data).join() === "received");
  const stored = db.prepare("SELECT * FROM form_submissions ORDER BY id DESC LIMIT 1").get();
  t("consent, created_at and status are stored", stored.consent === 1 && /^\d{4}-\d\d-\d\dT/.test(stored.created_at) && stored.status === "new");
  t("the email address is not stored a second time in the dedupe key", !stored.dedupe_key.includes("one@example.com") && stored.dedupe_key.length === 64);
  const okDemo = await post("demo", demo({}, td));
  t("valid demo post is stored", okDemo.status === 200 && rows("demo") === 1, okDemo.text);
  t("no audit row is written per public submit", auditCount() === a0);

  // Limits: per email, then all visitors together (cap is 5 per form per hour in this test)
  for (let i = 0; i < 3; i++) await post("contact", contact({ email: "same@example.com", name: i === 0 ? "=1+1" : "Same" }, tc));
  const fourth = await post("contact", contact({ email: "SAME@example.com" }, tc));
  t("the 4th post from one email in an hour is 429", fourth.status === 429, fourth.text);
  t("rows so far: 1 + 3", rows("contact") === 4);
  await post("contact", contact({ email: "five@example.com" }, tc));
  const over = await post("contact", contact({ email: "six@example.com" }, tc));
  t("global per-form cap gives 429 for a new email", over.status === 429 && rows("contact") === CAP, over.text);
  t("the other form still accepts posts", (await post("demo", demo({ workEmail: "other@example.com" }, td))).status === 200);

  // Admin API: sign-in and permissions
  const anon = new Client();
  t("list without a session is 401", (await anon.req("/api/admin/forms")).status === 401);
  t("export without a session is 401", (await anon.req("/api/admin/forms/export")).status === 401);
  t("detail without a session is 401", (await anon.req("/api/admin/forms/1")).status === 401);

  const viewer = new Client();
  await viewer.login(await mkUser("viewer", "viewer"));
  t("viewer: list is 200 (forms.read, read-only)", (await viewer.req("/api/admin/forms")).status === 200);
  t("viewer: export is 403", (await viewer.req("/api/admin/forms/export")).status === 403);

  const editor = new Client();
  await editor.login(await mkUser("editor", "editor"));
  const list = await editor.req("/api/admin/forms?form=contact");
  t("editor: list is 200 (forms.read)", list.status === 200 && list.json.data.length === CAP && list.json.data.every((r) => r.form === "contact"));
  t("list rows do not carry the dedupe key", !("dedupe_key" in list.json.data[0]));
  const id = list.json.data[0].id;
  t("editor: detail is 200", (await editor.req(`/api/admin/forms/${id}`)).status === 200);
  t("editor: stage change works (leads.edit)", (await editor.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "contacted" } })).status === 200);
  t("viewer: stage change is 403", (await viewer.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "won" } })).status === 403);
  t("editor: delete is 403", (await editor.req(`/api/admin/forms/${id}`, { method: "DELETE" })).status === 403);
  t("editor: export is 403", (await editor.req("/api/admin/forms/export")).status === 403);

  const boss = new Client();
  await boss.login(await mkUser("super_admin", "boss"));
  const patched = await boss.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "won" } });
  t("admin: status change works", patched.status === 200 && db.prepare("SELECT status FROM form_submissions WHERE id = ?").get(id).status === "won", patched.text);
  t("status change is audited", db.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'leads.update'").get().n === 2);
  t("admin: a status outside the list is 400", (await boss.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "bogus" } })).status === 400);
  t("admin: PATCH without the CSRF header is 403", (await boss.req(`/api/admin/forms/${id}`, { method: "PATCH", body: { status: "contacted" }, headers: { "x-csrf-token": "wrong" } })).status === 403);

  const csv = await boss.req("/api/admin/forms/export?form=contact");
  t("admin: export is a CSV download", csv.status === 200 && /text\/csv/.test(csv.headers.get("content-type")) && /attachment/.test(csv.headers.get("content-disposition")));
  t("CSV has a header and one line per row", csv.text.trim().split("\r\n").length === 1 + CAP, csv.text);
  t("CSV cell that starts with = is made safe", csv.text.includes(",'=1+1,") && !csv.text.includes(",=1+1,"));
  t("export is audited", db.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'forms.export'").get().n === 1);

  const del = await boss.req(`/api/admin/forms/${id}`, { method: "DELETE" });
  t("admin: delete works", del.status === 200 && rows("contact") === CAP - 1, del.text);
  t("deleted row is gone (404)", (await boss.req(`/api/admin/forms/${id}`)).status === 404);
  const delLog = db.prepare("SELECT summary FROM audit_log WHERE action = 'forms.delete'").get();
  t("delete is audited without the visitor's data", !!delLog && !/example\.com/.test(delLog.summary));

  console.log(`\n${pass} passed, ${fail} failed`);
}

main()
  .catch((e) => {
    console.error("FAIL  test run crashed:", e.message);
    fail++;
  })
  .finally(() => {
    stop();
    process.exit(fail ? 1 : 0);
  });
