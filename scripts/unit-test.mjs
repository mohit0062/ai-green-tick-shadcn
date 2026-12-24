#!/usr/bin/env node
// Credential-free checks: migrations on an in-memory DB, audit append-only triggers, validator, link allow-list.
// Run: node scripts/unit-test.mjs   (Node 24+; uses native TypeScript stripping for src/lib/validate.ts)
import { openSyncDb } from "./tests/pg-sync.mjs";
import { checkPasswordStrength } from "../src/lib/server/core/password.mjs";
import { isSafeImage, isSafeLink, v, validate } from "../src/lib/validate.ts";

let pass = 0;
let fail = 0;
const t = (n, c) => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}`);
};

// Needs DATABASE_URL pointing at a FRESH throwaway database with `prisma migrate deploy` applied (it writes one audit row that can never be deleted).
const db = openSyncDb();
const migs = db.prepare("SELECT migration_name, finished_at FROM _prisma_migrations ORDER BY migration_name").all();
t("all 4 Prisma migrations applied", migs.length === 4 && migs.every((m) => m.finished_at) && migs[0].migration_name.endsWith("_init"));
t("permissions seeded (27)", db.prepare("SELECT COUNT(*) n FROM permissions").get().n === 27);
t("built-in roles seeded", db.prepare("SELECT COUNT(*) n FROM roles WHERE builtin = true").get().n === 3);
t("role id counter is past the seeded ids", db.prepare("INSERT INTO roles (key, name) VALUES ('zz_unit', 'zz') RETURNING id").get().id === 4);
db.prepare("DELETE FROM roles WHERE key = 'zz_unit'").run();
const perms = (role) =>
  db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id = rp.role_id WHERE r.key = ?").get(role).n;
t("viewer has exactly 3 permissions (content, leads and campaigns read)", perms("viewer") === 3);
t("editor has no users/roles permissions", db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id=rp.role_id WHERE r.key='editor' AND (rp.permission LIKE 'users.%' OR rp.permission LIKE 'roles.%')").get().n === 0);
t("viewer has no write permission", db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id=rp.role_id WHERE r.key='viewer' AND rp.permission NOT IN ('content.read', 'forms.read', 'campaigns.read')").get().n === 0);
db.prepare("INSERT INTO audit_log (action, summary) VALUES ('x','y')").run();
let blocked = 0;
for (const sql of ["UPDATE audit_log SET summary='z'", "DELETE FROM audit_log", "TRUNCATE audit_log"]) {
  try {
    db.exec(sql);
  } catch {
    blocked++;
  }
}
t("audit_log rejects UPDATE, DELETE and TRUNCATE", blocked === 3);
let dupEmail = false;
try {
  db.exec("INSERT INTO users (email, name, password_hash, role_id) VALUES ('Dup@x.test','a','h',1), ('dup@x.test','b','h',1)");
} catch {
  dupEmail = true;
}
t("email is unique ignoring case", dupEmail);
let badExt = false;
try {
  db.exec("INSERT INTO media (id, ext, mime, bytes, width, height, sha256) VALUES ('a','exe','x',1,1,1,'h')");
} catch {
  badExt = true;
}
t("media.ext CHECK constraint holds", badExt);
db.close();

t("weak password rejected", checkPasswordStrength("short") !== null && checkPasswordStrength("a-long-enough-pass") === null);
for (const ok of ["https://a.com/x", "http://a.com", "mailto:a@b.co", "tel:+911234", "/pricing", "#faq", ""]) t(`link allowed: ${ok || "(empty)"}`, isSafeLink(ok));
for (const bad of ["javascript:alert(1)", "data:text/html,x", "//evil.com", "ftp://x.com", "/a b", "JaVaScRiPt:1", "vbscript:x"]) t(`link rejected: ${bad}`, !isSafeLink(bad));
t("image path ok", isSafeImage("/assets/a.png") && isSafeImage("https://x.com/a.png"));
t("image path traversal rejected", !isSafeImage("/a/../../etc/passwd") && !isSafeImage("javascript:x"));

const schema = v.object({ a: v.string({ min: 1, max: 5 }), n: v.optional(v.int({ min: 1 })), l: v.array(v.object({ x: v.string() }), { max: 2 }) });
t("validator accepts valid input", validate(schema, { a: "ok", l: [{ x: "1" }] }).ok);
const bad = validate(schema, { a: "toolong!", l: [{ x: 1 }], extra: 1 });
t("validator reports paths for bad input", !bad.ok && bad.errors.some((e) => e.path === "a") && bad.errors.some((e) => e.path === "l[0].x") && bad.errors.some((e) => e.path === "extra"));
t("json validator caps depth", !validate(v.json({ maxDepth: 2 }), { a: { b: { c: { d: 1 } } } }).ok);
t("json validator caps size", !validate(v.json({ maxBytes: 10 }), { a: "x".repeat(50) }).ok);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
