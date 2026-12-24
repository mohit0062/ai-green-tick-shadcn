#!/usr/bin/env node
// Part D tests: code editor guards, versions, backups, CLI restore. Never touches the live tree or the real data folder.
//
//   node scripts/tests/d.mjs
//     Part 1 (always): core functions and the two CLI scripts, on temp folders made here.
//   ADMIN_DATA_DIR=/tmp/x BASE=http://localhost:3200 node scripts/tests/d.mjs
//     Part 2 (only when ADMIN_DATA_DIR is set and the server at BASE answers): the HTTP side.
//     With `ADMIN_CODE_ROOT=/tmp/fixture` set on BOTH the dev server and this script, the editor flow is tested too.
//
// Test users are made in the temp DB only. Passwords are random and never printed.
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { openSyncDb } from "./pg-sync.mjs";

const HTTP_DATA = process.env.ADMIN_DATA_DIR || "";
const HTTP_ROOT = process.env.ADMIN_CODE_ROOT || "";
const BASE = process.env.BASE || "http://localhost:3200";
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};
const throwsWith = (fn, re) => {
  try {
    fn();
  } catch (e) {
    return re ? re.test(String(e?.message)) || e?.status !== undefined : true;
  }
  return false;
};
const mk = (p) => fs.mkdirSync(p, { recursive: true });
const tmpDir = (tag) => fs.mkdtempSync(path.join(os.tmpdir(), `ais-d-${tag}-`));

const core = await import("../../src/lib/server/code/core.mjs");
const bcore = await import("../../src/lib/server/backup/core.mjs");
const { hashPassword } = await import("../../src/lib/server/core/password.mjs");

// ---------------------------------------------------------------- Part 1a: editor switch
const on = { ADMIN_CODE_EDITOR: "1", NODE_ENV: "development" };
t("editor off by default", !core.editorState({}, "localhost:3000").on);
t("editor on: flag + development + localhost", core.editorState(on, "localhost:3101").on);
t("editor on: 127.0.0.1", core.editorState(on, "127.0.0.1:3101").on);
t("editor off: no flag", !core.editorState({ NODE_ENV: "development" }, "localhost").on);
t("editor off: production", !core.editorState({ ...on, NODE_ENV: "production" }, "localhost").on);
t("editor off: VERCEL set", !core.editorState({ ...on, VERCEL: "1" }, "localhost").on);
t("editor off: other host", !core.editorState(on, "evil.example").on);
t("editor off: host with localhost prefix", !core.editorState(on, "localhost.evil.example").on);
t("editor off: no host", !core.editorState(on, null).on);

// ---------------------------------------------------------------- Part 1b: path rules
for (const p of ["src/components/ui/a.tsx", "src/content/x.json", "src/app/page.tsx", "src/app/pricing/page.tsx", "src/components/[id]/b.ts", "src/components/(g)/c.css"]) {
  t(`path allowed: ${p}`, !throwsWith(() => core.checkRel(p)));
}
const badPaths = [
  "../etc/passwd",
  "src/components/../lib/server/auth.ts",
  "/etc/passwd",
  "src/components/a.tsx\u0000.png",
  "src\\components\\a.tsx",
  "C:/x.tsx",
  "",
  ".env",
  ".env.local",
  "src/components/.env.json",
  "data/app.db",
  "backups/x/app.db",
  ".git/config",
  "node_modules/x/index.ts",
  ".next/server/x.json",
  "src/lib/server/auth.ts",
  "src/lib/admin/nav.ts",
  "src/app/admin/layout.tsx",
  "src/app/admin/(panel)/code/page.tsx",
  "src/app/api/admin/code/read/route.ts",
  "src/components/admin/shell.tsx",
  "src/cms/registry/home.ts",
  "db/migrations/001_core.sql",
  "scripts/restore-db.mjs",
  "next.config.ts",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "proxy.ts",
  "middleware.ts",
  "src/proxy.ts",
  "SRC/LIB/SERVER/auth.ts",
  "src/Lib/Server/auth.ts",
  "src/app/layout.tsx",
  "src/components/a.png",
  "src/components/a.tsx ",
  "src/components/\u0430.tsx",
  "src/components//a.tsx",
  "src/components/",
];
for (const p of badPaths) t(`path rejected: ${JSON.stringify(p)}`, throwsWith(() => core.checkRel(p)));

// ---------------------------------------------------------------- Part 1c: fixture tree
const fx = tmpDir("fx");
const w = (rel, text) => {
  mk(path.dirname(path.join(fx, rel)));
  fs.writeFileSync(path.join(fx, rel), text);
};
w("src/components/demo.tsx", "export function Demo() {\n  return <p>hello</p>;\n}\n");
w("src/content/data.json", '{"a":1}\n');
w("src/app/page.tsx", "export default function P() {\n  return <main />;\n}\n");
w("src/components/style.css", ".a { color: red; }\n");
w("src/lib/server/secret.ts", "export const k = 'never';\n");
w("src/components/admin/guard.tsx", "export const g = 1;\n");
w(".env.local", "SECRET=1\n");
w("src/components/big.ts", "x".repeat(core.MAX_BYTES + 1));
fs.writeFileSync(path.join(fx, "src/components/binary.ts"), Buffer.from([0x61, 0xff, 0xfe, 0x62]));
fs.writeFileSync(path.join(fx, "src/components/nul.ts"), Buffer.from("a\u0000b"));
fs.symlinkSync(path.join(fx, "src/lib/server/secret.ts"), path.join(fx, "src/components/link.ts"));
fs.symlinkSync(path.join(fx, "src/lib/server"), path.join(fx, "src/components/linkdir"));
w("src/components/orig.ts", "export const o = 1;\n");
fs.linkSync(path.join(fx, "src/components/orig.ts"), path.join(fx, "src/components/hard.tsx"));

const rd = (p) => core.readGuarded(fx, p);
const demo = rd("src/components/demo.tsx");
t("read allowed file", demo.text.includes("hello") && demo.sha256 === core.sha256(Buffer.from(demo.text)));
t("read json / css / app page", !!rd("src/content/data.json") && !!rd("src/components/style.css") && !!rd("src/app/page.tsx"));
t("deny list: server code", throwsWith(() => rd("src/lib/server/secret.ts")));
t("deny list: admin components", throwsWith(() => rd("src/components/admin/guard.tsx")));
t("deny list: .env.local", throwsWith(() => rd(".env.local")));
t("symlink file rejected", throwsWith(() => rd("src/components/link.ts")));
t("symlink directory rejected", throwsWith(() => rd("src/components/linkdir/secret.ts")));
t("hard link rejected", throwsWith(() => rd("src/components/hard.tsx")));
t("missing file -> 404, no create", throwsWith(() => rd("src/components/none.tsx")) && !fs.existsSync(path.join(fx, "src/components/none.tsx")));
t("over 200 KB rejected", throwsWith(() => rd("src/components/big.ts")));
t("invalid UTF-8 rejected", throwsWith(() => rd("src/components/binary.ts")));
t("null byte rejected", throwsWith(() => rd("src/components/nul.ts")));
t("traversal rejected at read", throwsWith(() => rd("src/components/../lib/server/secret.ts")));
const listed = core.listFiles(fx);
t("list has allowed files", listed.includes("src/components/demo.tsx") && listed.includes("src/content/data.json") && listed.includes("src/app/page.tsx"));
t("list skips denied, symlinks", !listed.some((f) => /secret|guard|\.env|link/.test(f)));

// ---------------------------------------------------------------- Part 1d: syntax, diff, atomic write
t("syntax ok: tsx", (await core.syntaxCheck("src/components/demo.tsx", demo.text)).ok);
const badTsx = await core.syntaxCheck("src/components/demo.tsx", "export function Demo() {\n  return <p>hello;\n}\n");
t("syntax error found: tsx", !badTsx.ok && badTsx.errors.length > 0 && badTsx.errors[0].line >= 1);
t("syntax: json ok / bad", (await core.syntaxCheck("a.json", '{"a":1}')).ok && !(await core.syntaxCheck("a.json", "{a:1}")).ok);
t("syntax: css ok / bad", (await core.syntaxCheck("a.css", ".a{color:red}")).ok && !(await core.syntaxCheck("a.css", ".a{color:red")).ok);
const d = core.unifiedDiff("a\nb\nc\n", "a\nB\nc\n");
t("diff shows change", d.includes("-b") && d.includes("+B") && core.unifiedDiff("x", "x") === "");

const next = demo.text.replace("hello", "world");
const newSha = core.writeAtomic(fx, "src/components/demo.tsx", next);
t("atomic write replaces text, returns hash", fs.readFileSync(path.join(fx, "src/components/demo.tsx"), "utf8") === next && newSha === core.sha256(Buffer.from(next)));
t("no temp file left", !fs.readdirSync(path.join(fx, "src/components")).some((f) => f.endsWith(".tmp")));
t("write refused: denied path", throwsWith(() => core.writeAtomic(fx, "src/lib/server/secret.ts", "x")));
t("write refused: over 200 KB", throwsWith(() => core.writeAtomic(fx, "src/components/demo.tsx", "y".repeat(core.MAX_BYTES + 1))));
t("write refused: null byte", throwsWith(() => core.writeAtomic(fx, "src/components/demo.tsx", "a\u0000")));
t("write refused: no create", throwsWith(() => core.writeAtomic(fx, "src/components/new.tsx", "x")) && !fs.existsSync(path.join(fx, "src/components/new.tsx")));
t("denied file untouched", fs.readFileSync(path.join(fx, "src/lib/server/secret.ts"), "utf8").includes("never"));

// ---------------------------------------------------------------- Part 1e: backup + CLI restore on temp copies
// NOT PORTED: this part tested the SQLite file backup and the SQLite restore script. Backups are pg_dump files now, so it needs
// a rewrite against the PostgreSQL tools (pg_dump / pg_restore are not installed on the machine this was ported on).
// It is skipped unless D_PART_1E=1 and would fail on the SQLite calls below.
if (process.env.D_PART_1E !== "1") console.log("SKIP  Part 1e (file backup + CLI restore): not ported to PostgreSQL yet");
else {
const data = tmpDir("data");
process.env.ADMIN_DATA_DIR = data;
const { openDatabase } = await import("../../src/lib/server/core/open.mjs");
const db = openDatabase();
const mkUser = async (role, tag) => {
  const pw = crypto.randomBytes(12).toString("base64url") + "Aa1";
  const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
  const r = db.prepare("SELECT id FROM roles WHERE key = ?").get(role);
  db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, tag, await hashPassword(pw), r.id);
  return { email, pw };
};
t("migration 005 applied", !!db.prepare("SELECT 1 FROM schema_migrations WHERE id = '005_code_backup.sql'").get());
t("permissions seeded, granted to nobody", db.prepare("SELECT COUNT(*) n FROM permissions WHERE key IN ('code.edit','backups.manage')").get().n === 2 && db.prepare("SELECT COUNT(*) n FROM role_permissions WHERE permission IN ('code.edit','backups.manage')").get().n === 0);
const admin = await mkUser("super_admin", "super");
mk(path.join(data, "uploads"));
fs.writeFileSync(path.join(data, "uploads", "abc.png"), "PNGDATA");
fs.symlinkSync("/etc/hosts", path.join(data, "uploads", "evil-link"));
db.prepare("INSERT INTO sessions (user_id, token_hash, created_at, last_seen_at, expires_at, user_agent) VALUES (1,'h1',1,1,9999999999999,'')").run();
const meta = bcore.createBackupFiles(db, data, "20260101-000000", null);
const bdir = path.join(data, "backups", "20260101-000000");
const mode = (p) => (fs.statSync(p).mode & 0o777).toString(8);
t("backup has db, uploads, meta", fs.existsSync(path.join(bdir, "app.db")) && fs.existsSync(path.join(bdir, "uploads", "abc.png")) && meta.uploadFiles === 1);
t("backup skips symlinks in uploads", !fs.existsSync(path.join(bdir, "uploads", "evil-link")));
t("modes: dir 0700, files 0600", mode(path.join(data, "backups")) === "700" && mode(bdir) === "700" && mode(path.join(bdir, "app.db")) === "600" && mode(path.join(bdir, "uploads", "abc.png")) === "600" && mode(path.join(bdir, "meta.json")) === "600");
t("backup name rule", !bcore.NAME_RE.test("../x") && !bcore.NAME_RE.test("20260101-000000/../x") && bcore.NAME_RE.test("20260101-000000-pre-restore"));
t("second backup with same name refused", throwsWith(() => bcore.createBackupFiles(db, data, "20260101-000000", null)));

// change the live DB and uploads after the backup
db.prepare("INSERT INTO audit_log (action, summary) VALUES ('test.marker','after-backup')").run();
fs.writeFileSync(path.join(data, "uploads", "later.png"), "LATER");
db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
db.close();

const run = (...a) => spawnSync(process.execPath, [path.join(repo, "scripts/restore-db.mjs"), ...a], { cwd: repo, env: { ...process.env, ADMIN_DATA_DIR: data }, encoding: "utf8" });
let r = run("20260101-000000");
t("restore refuses without --confirm-server-stopped", r.status !== 0 && /confirm-server-stopped/.test(r.stderr));
r = run("../../etc", "--confirm-server-stopped");
t("restore refuses a path as name", r.status !== 0);
r = run("20990101-000000", "--confirm-server-stopped");
t("restore refuses unknown backup", r.status !== 0);
r = run("20260101-000000", "--check");
t("restore --check passes and changes nothing", r.status === 0 && fs.existsSync(path.join(data, "uploads", "later.png")) && !fs.readdirSync(data).some((f) => f.startsWith(".restore-")));

// damaged / foreign / lock-out backups
const clone = (n) => {
  const to = path.join(data, "backups", n);
  fs.cpSync(bdir, to, { recursive: true });
  const m = JSON.parse(fs.readFileSync(path.join(to, "meta.json"), "utf8"));
  fs.writeFileSync(path.join(to, "meta.json"), JSON.stringify({ ...m, name: n }));
  return path.join(to, "app.db");
};
fs.writeFileSync(clone("20260101-000001"), crypto.randomBytes(8192));
r = run("20260101-000001", "--confirm-server-stopped");
t("restore refuses a damaged backup", r.status !== 0);
{
  const { DatabaseSync } = await import("node:sqlite");
  const f = clone("20260101-000002");
  const x = new DatabaseSync(f);
  x.exec("INSERT INTO schema_migrations (id) VALUES ('999_from_the_future.sql')");
  x.close();
  r = run("20260101-000002", "--confirm-server-stopped");
  t("restore refuses unknown migrations", r.status !== 0 && /999_from_the_future/.test(r.stderr));
  const g = clone("20260101-000003");
  const y = new DatabaseSync(g);
  y.exec("UPDATE users SET disabled = 1");
  y.close();
  r = run("20260101-000003", "--confirm-server-stopped");
  t("restore refuses a backup with no active super admin", r.status !== 0 && /super admin/.test(r.stderr));
}
t("refused restores left the live DB alone", fs.existsSync(path.join(data, "uploads", "later.png")));

r = run("20260101-000000", "--confirm-server-stopped");
t("restore succeeds", r.status === 0, r.stderr);
{
  const { DatabaseSync } = await import("node:sqlite");
  const x = new DatabaseSync(path.join(data, "app.db"));
  t("restored DB: marker gone (back to backup state)", x.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'test.marker'").get().n === 0);
  t("restored DB: all sessions deleted", x.prepare("SELECT COUNT(*) n FROM sessions").get().n === 0);
  t("restored DB: restore is audited", x.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'backups.restore'").get().n === 1);
  t("restored DB: integrity ok", Object.values(x.prepare("PRAGMA integrity_check").get())[0] === "ok");
  x.close();
}
t("restored uploads: backup state", fs.existsSync(path.join(data, "uploads", "abc.png")) && !fs.existsSync(path.join(data, "uploads", "later.png")));
const pre = fs.readdirSync(path.join(data, "backups")).filter((n) => n.endsWith("-pre-restore"));
t("pre-restore backup made (has the later upload)", pre.length === 1 && fs.existsSync(path.join(data, "backups", pre[0], "uploads", "later.png")));
t("no temp files left", !fs.readdirSync(data).some((f) => f.startsWith(".restore-") || f.startsWith(".uploads-")));
t("DB file mode 0600", mode(path.join(data, "app.db")) === "600");

// restore-file.mjs on the fixture
{
  const { DatabaseSync } = await import("node:sqlite");
  const x = new DatabaseSync(path.join(data, "app.db"));
  const before = fs.readFileSync(path.join(fx, "src/components/demo.tsx"), "utf8");
  const orig = before.replace("world", "hello");
  x.prepare("INSERT INTO code_file_versions (path, kind, content, sha256, new_sha256) VALUES (?,?,?,?,?)").run("src/components/demo.tsx", "save", orig, core.sha256(Buffer.from(orig)), core.sha256(Buffer.from(before)));
  x.close();
  const rf = (...a) => spawnSync(process.execPath, [path.join(repo, "scripts/restore-file.mjs"), ...a], { cwd: repo, env: { ...process.env, ADMIN_DATA_DIR: data, ADMIN_CODE_ROOT: fx }, encoding: "utf8" });
  let q = rf("src/components/demo.tsx");
  t("restore-file lists versions", q.status === 0 && /#1\s+save/.test(q.stdout), q.stderr);
  q = rf("src/lib/server/secret.ts", "1");
  t("restore-file refuses denied path", q.status !== 0);
  q = rf("src/components/demo.tsx", "1");
  t("restore-file writes the old text back", q.status === 0 && fs.readFileSync(path.join(fx, "src/components/demo.tsx"), "utf8") === orig, q.stderr);
  const y = new DatabaseSync(path.join(data, "app.db"));
  t("restore-file adds a rollback version and audit row", y.prepare("SELECT COUNT(*) n FROM code_file_versions WHERE kind = 'rollback'").get().n === 1 && y.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'code.rollback'").get().n === 1);
  y.close();
}
fs.rmSync(data, { recursive: true, force: true });
}
fs.rmSync(fx, { recursive: true, force: true });

// ---------------------------------------------------------------- Part 2: HTTP
const reachable = await fetch(BASE + "/api/admin/auth/me").then(() => true, () => false);
if (!HTTP_DATA || !reachable) {
  console.log(`SKIP  HTTP part (${!HTTP_DATA ? "ADMIN_DATA_DIR not set" : "no server at " + BASE})`);
} else {
  process.env.ADMIN_DATA_DIR = HTTP_DATA;
  const sdb = openSyncDb();
  const user = async (role, tag) => {
    const pw = crypto.randomBytes(12).toString("base64url") + "Aa1";
    const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
    const rr = sdb.prepare("SELECT id FROM roles WHERE key = ?").get(role);
    sdb.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, tag, await hashPassword(pw), rr.id);
    return { email, pw };
  };
  class Client {
    jar = {};
    csrf = "";
    async req(p, { method = "GET", body, host } = {}) {
      const h = {};
      if (body !== undefined) h["content-type"] = "application/json";
      if (method !== "GET") {
        h.origin = host ? `http://${host}` : BASE;
        if (this.csrf) h["x-csrf-token"] = this.csrf;
      }
      const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
      if (cookie) h.cookie = cookie;
      let status, text, headers;
      if (host) {
        // fetch cannot set Host; use node:http for the wrong-Host test.
        const u = new URL(BASE + p);
        ({ status, text, headers } = await new Promise((res, rej) => {
          const q = http.request({ hostname: u.hostname, port: u.port, path: u.pathname + u.search, method, headers: { ...h, host } }, (m) => {
            let s = "";
            m.on("data", (c) => (s += c));
            m.on("end", () => res({ status: m.statusCode, text: s, headers: m.headers }));
          });
          q.on("error", rej);
          if (body !== undefined) q.write(JSON.stringify(body));
          q.end();
        }));
      } else {
        const res = await fetch(BASE + p, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" });
        status = res.status;
        headers = res.headers;
        for (const c of res.headers.getSetCookie?.() ?? []) {
          const [kv] = c.split(";");
          const i = kv.indexOf("=");
          const val = kv.slice(i + 1);
          if (val === "" || /max-age=0/i.test(c)) delete this.jar[kv.slice(0, i)];
          else this.jar[kv.slice(0, i)] = val;
        }
        text = await res.text();
      }
      let json;
      try {
        json = JSON.parse(text);
      } catch {}
      return { status, json, text, headers };
    }
    async login(u) {
      const rr = await this.req("/api/admin/auth/login", { method: "POST", body: { email: u.email, password: u.pw } });
      if (rr.status !== 200) return rr;
      this.csrf = (await this.req("/api/admin/auth/me")).json.data.csrf;
      return rr;
    }
  }

  const sup = await user("super_admin", "dsuper");
  const ed = await user("editor", "deditor");
  const vw = await user("viewer", "dviewer");
  const anon = new Client();
  const s = new Client();
  const e = new Client();
  const v = new Client();
  await s.login(sup);
  await e.login(ed);
  await v.login(vw);

  const routes = [
    ["GET", "/api/admin/code/files"],
    ["POST", "/api/admin/code/read", { path: "src/components/x.tsx", confirmPassword: "x" }],
    ["POST", "/api/admin/code/preview", { path: "src/components/x.tsx", content: "", confirmPassword: "x" }],
    ["POST", "/api/admin/code/save", { path: "src/components/x.tsx", content: "", baseSha256: "0".repeat(64), confirmPassword: "x" }],
    ["GET", "/api/admin/code/versions?path=src/components/x.tsx"],
    ["POST", "/api/admin/code/rollback", { versionId: 1, confirmPassword: "x" }],
    ["GET", "/api/admin/backups"],
    ["POST", "/api/admin/backups"],
    ["POST", "/api/admin/backups/20000101-000000/download", { confirmPassword: "x" }],
    ["POST", "/api/admin/backups/20000101-000000/verify"],
    ["DELETE", "/api/admin/backups/20000101-000000", { confirmPassword: "x" }],
  ];
  for (const [m, p, b] of routes) {
    let q = await anon.req(p, { method: m, body: b });
    t(`anonymous ${m} ${p.split("?")[0]} -> 401`, q.status === 401, q.status);
    q = await v.req(p, { method: m, body: b });
    t(`viewer ${m} ${p.split("?")[0]} -> 403`, q.status === 403, q.status);
    q = await e.req(p, { method: m, body: b });
    t(`editor ${m} ${p.split("?")[0]} -> 403`, q.status === 403, q.status);
  }
  // A custom role that holds the permission is still not enough: the role key must be super_admin.
  const cust = await user("viewer", "dcustom");
  sdb.prepare("INSERT INTO roles (key, name, description, builtin) VALUES ('d_custom','D custom','',false) ON CONFLICT DO NOTHING").run();
  const crole = sdb.prepare("SELECT id FROM roles WHERE key='d_custom'").get().id;
  sdb.prepare("INSERT INTO role_permissions (role_id, permission) VALUES (?, 'backups.manage'), (?, 'code.edit') ON CONFLICT DO NOTHING").run(crole, crole);
  sdb.prepare("UPDATE users SET role_id = ? WHERE email = ?").run(crole, cust.email);
  const c = new Client();
  await c.login(cust);
  let q = await c.req("/api/admin/backups");
  t("custom role with backups.manage but not super_admin -> 403", q.status === 403, q.status);
  q = await c.req("/api/admin/code/files");
  t("custom role with code.edit but not super_admin -> 403", q.status === 403, q.status);

  // ---- backups over HTTP (needs the PostgreSQL client tools: backups are pg_dump files)
  const havePgDump = spawnSync(process.env.PG_DUMP_BIN || "pg_dump", ["--version"]).status === 0;
  if (!havePgDump) console.log("SKIP  backups over HTTP: pg_dump not found (set PG_DUMP_BIN)");
  else {
  q = await s.req("/api/admin/backups", { method: "POST" });
  t("super admin makes a backup", q.status === 200 && q.json?.ok && /^\d{8}-\d{6}$/.test(q.json.data.name), q.text.slice(0, 200));
  const bid = q.json?.data?.name;
  const bname = bid;
  q = await s.req("/api/admin/backups");
  t("backup is listed", q.status === 200 && q.json.data.backups.some((b) => b.name === bid && b.dbBytes > 0));
  t("list never shows a file path", !/\/tmp\/|\/var\/|\/Users\//.test(q.text));
  q = await s.req(`/api/admin/backups/${bid}/verify`, { method: "POST" });
  t("verify a good backup", q.status === 200 && q.json?.data?.ok === true && q.json.data.tocEntries > 0, q.text.slice(0, 200));
  q = await s.req(`/api/admin/backups/${bid}/download`, { method: "POST", body: { confirmPassword: "wrong-password-123" } });
  t("download with wrong password -> 403", q.status === 403, q.status);
  q = await s.req(`/api/admin/backups/${bid}/download`, { method: "POST", body: { confirmPassword: sup.pw } });
  t("download with right password -> database file", q.status === 200 && q.text.startsWith("PGDMP") && /attachment/.test(q.headers.get("content-disposition") ?? ""), q.status);
  q = await s.req(`/api/admin/backups/${bid}/download`, { method: "POST", body: { confirmPassword: sup.pw, file: "uploads" } });
  t("download of the uploads archive: file or 404 when there are no uploads", q.status === 200 || q.status === 404, q.status);
  q = await s.req("/api/admin/backups/abc/download", { method: "POST", body: { confirmPassword: sup.pw } });
  t("download with a bad name -> 404", q.status === 404, q.status);
  q = await s.req("/api/admin/backups/..%2F..%2Fetc/verify", { method: "POST" });
  t("verify with a path-like name -> refused", q.status === 404 || q.status === 400, q.status);
  q = await s.req("/api/admin/backups/20000101-000000/download", { method: "POST", body: { confirmPassword: sup.pw } });
  t("download of unknown backup -> 404", q.status === 404, q.status);
  q = await s.req(`/api/admin/backups/${bid}`, { method: "DELETE", body: { confirmPassword: sup.pw } });
  t("delete backup (audited)", q.status === 200 && sdb.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'backups.delete'").get().n >= 1, q.text.slice(0, 200));
  t("backup folder is gone", !!bname && !fs.existsSync(path.join(process.env.BACKUP_DIR || path.join(HTTP_DATA, "backups-pg"), bname)));
  q = await s.req("/api/admin/backups", { method: "POST" });
  t("a new backup after the delete", q.status === 200 && q.json?.ok, q.text.slice(0, 200));
  t("backup rows audited without content", sdb.prepare("SELECT COUNT(*) n FROM audit_log WHERE action LIKE 'backups.%'").get().n >= 4);
  q = await s.req("/api/admin/backups");
  for (const b of q.json.data.backups) await s.req(`/api/admin/backups/${b.name}`, { method: "DELETE", body: { confirmPassword: sup.pw } });
  }

  // ---- code editor over HTTP
  q = await s.req("/api/admin/code/files");
  if (q.status === 403) {
    t("editor is off here: super admin gets 403 with a reason", /off|only|never/i.test(q.json?.error?.message ?? ""), q.text.slice(0, 200));
    q = await s.req("/api/admin/code/read", { method: "POST", body: { path: "src/components/x.tsx", confirmPassword: sup.pw } });
    t("editor is off here: read -> 403", q.status === 403, q.status);
    console.log("SKIP  editor-on HTTP tests (server is not `next dev` with ADMIN_CODE_EDITOR=1)");
  } else if (!HTTP_ROOT || path.resolve(HTTP_ROOT) === repo) {
    console.log("SKIP  editor-on HTTP tests: set ADMIN_CODE_ROOT to a temp fixture folder (the live tree is never used)");
  } else {
    const demoRel = "src/components/demo.tsx";
    const dpath = path.join(HTTP_ROOT, demoRel);
    mk(path.dirname(dpath));
    if (!fs.existsSync(dpath)) fs.writeFileSync(dpath, "export function Demo() {\n  return <p>hello</p>;\n}\n");
    mk(path.join(HTTP_ROOT, "src/lib/server"));
    fs.writeFileSync(path.join(HTTP_ROOT, "src/lib/server/secret.ts"), "export const k = 'never';\n");
    sdb.prepare("DELETE FROM code_file_versions").run(); // temp DB only: a re-run starts clean
    const original = fs.readFileSync(dpath, "utf8");
    q = await s.req("/api/admin/code/files");
    t("editor on: file list has demo, not server code", q.json.data.files.includes(demoRel) && !q.json.data.files.some((f) => f.includes("secret")));
    q = await s.req("/api/admin/code/files", { host: "evil.example" });
    t("wrong Host header -> 403", q.status === 403, q.status);
    q = await s.req("/api/admin/code/files", { host: "127.0.0.1:" + new URL(BASE).port });
    t("Host 127.0.0.1 is accepted", q.status === 200, q.status);
    q = await s.req("/api/admin/code/read", { method: "POST", body: { path: demoRel, confirmPassword: "wrong-password-123" } });
    t("read with wrong password -> 403", q.status === 403, q.status);
    for (const p of ["src/lib/server/secret.ts", "../etc/passwd", ".env.local", "src/components/../lib/server/secret.ts", "/etc/passwd", "src/components/none.tsx"]) {
      q = await s.req("/api/admin/code/read", { method: "POST", body: { path: p, confirmPassword: sup.pw } });
      t(`read ${JSON.stringify(p)} refused`, q.status >= 400 && q.status < 500 && !q.text.includes("never"), q.status);
    }
    q = await s.req("/api/admin/code/read", { method: "POST", body: { path: demoRel, confirmPassword: sup.pw } });
    t("read with password", q.status === 200 && q.json.data.content === original);
    const base = q.json.data.sha256;
    const edited = original.replace("hello", "EDITED_MARKER");
    q = await s.req("/api/admin/code/preview", { method: "POST", body: { path: demoRel, content: edited, confirmPassword: sup.pw } });
    t("preview: diff + syntax ok, nothing written", q.status === 200 && q.json.data.syntax.ok && q.json.data.diff.includes("+") && fs.readFileSync(dpath, "utf8") === original, q.text.slice(0, 300));
    q = await s.req("/api/admin/code/preview", { method: "POST", body: { path: demoRel, content: "export function (", confirmPassword: sup.pw } });
    t("preview: syntax error reported", q.status === 200 && !q.json.data.syntax.ok);
    q = await s.req("/api/admin/code/save", { method: "POST", body: { path: demoRel, content: "export function (", baseSha256: base, confirmPassword: sup.pw } });
    t("save with syntax error -> 422, file unchanged", q.status === 422 && fs.readFileSync(dpath, "utf8") === original, q.status);
    q = await s.req("/api/admin/code/save", { method: "POST", body: { path: demoRel, content: edited, baseSha256: "1".repeat(64), confirmPassword: sup.pw } });
    t("save with stale hash -> 409", q.status === 409, q.status);
    q = await s.req("/api/admin/code/save", { method: "POST", body: { path: demoRel, content: edited, baseSha256: base, confirmPassword: "wrong-password-123" } });
    t("save with wrong password -> 403", q.status === 403 && fs.readFileSync(dpath, "utf8") === original, q.status);
    q = await s.req("/api/admin/code/save", { method: "POST", body: { path: demoRel, content: "x".repeat(210_000), baseSha256: base, confirmPassword: sup.pw } });
    t("save over 200 KB refused", q.status >= 400 && q.status < 500 && fs.readFileSync(dpath, "utf8") === original, q.status);
    q = await s.req("/api/admin/code/save", { method: "POST", body: { path: demoRel, content: edited, baseSha256: base, confirmPassword: sup.pw } });
    t("save ok, file changed on disk", q.status === 200 && fs.readFileSync(dpath, "utf8") === edited, q.text.slice(0, 200));
    const row = sdb.prepare("SELECT * FROM audit_log WHERE action = 'code.save' ORDER BY id DESC LIMIT 1").get();
    t("audit holds path and hashes only, no text", !!row && row.after_json.includes(demoRel) && row.after_json.includes(core.sha256(Buffer.from(edited))) && !/EDITED_MARKER|hello/.test(JSON.stringify(row)));
    q = await s.req(`/api/admin/code/versions?path=${encodeURIComponent(demoRel)}`);
    t("version list has the old text's hash, no text", q.status === 200 && q.json.data.versions.length === 1 && q.json.data.versions[0].sha256 === core.sha256(Buffer.from(original)) && !/hello/.test(q.text));
    const vid = q.json.data.versions[0].id;
    q = await s.req("/api/admin/code/rollback", { method: "POST", body: { versionId: vid, confirmPassword: sup.pw } });
    t("rollback restores the old text as a new version", q.status === 200 && fs.readFileSync(dpath, "utf8") === original, q.text.slice(0, 200));
    q = await s.req(`/api/admin/code/versions?path=${encodeURIComponent(demoRel)}`);
    t("rollback added a version (2 rows now)", q.json.data.versions.length === 2 && q.json.data.versions[0].kind === "rollback");
    q = await s.req("/api/admin/code/rollback", { method: "POST", body: { versionId: 999999, confirmPassword: sup.pw } });
    t("rollback of unknown version -> 404", q.status === 404, q.status);
    t("denied file never changed", fs.readFileSync(path.join(HTTP_ROOT, "src/lib/server/secret.ts"), "utf8").includes("never"));
  }
  sdb.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
