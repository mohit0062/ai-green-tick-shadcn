#!/usr/bin/env node
// Credential-free checks: migrations on an in-memory DB, audit append-only triggers, validator, link allow-list.
// Run: node scripts/unit-test.mjs   (Node 24+; uses native TypeScript stripping for src/lib/validate.ts)
import { DatabaseSync } from "node:sqlite";
import { migrate } from "../src/lib/server/core/migrate.mjs";
import { checkPasswordStrength } from "../src/lib/server/core/password.mjs";
import { isSafeImage, isSafeLink, v, validate } from "../src/lib/validate.ts";

let pass = 0;
let fail = 0;
const t = (n, c) => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}`);
};

const db = new DatabaseSync(":memory:");
const applied = migrate(db);
t("migration 001 applies first", applied[0] === "001_core.sql");
t("migration is idempotent", migrate(db).length === 0);
t("built-in roles seeded", db.prepare("SELECT COUNT(*) n FROM roles WHERE builtin = 1").get().n === 3);
const perms = (role) =>
  db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id = rp.role_id WHERE r.key = ?").get(role).n;
t("viewer has exactly 1 permission", perms("viewer") === 1);
t("editor has no users/roles permissions", db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id=rp.role_id WHERE r.key='editor' AND (rp.permission LIKE 'users.%' OR rp.permission LIKE 'roles.%')").get().n === 0);
t("viewer has no write permission", db.prepare("SELECT COUNT(*) n FROM role_permissions rp JOIN roles r ON r.id=rp.role_id WHERE r.key='viewer' AND rp.permission != 'content.read'").get().n === 0);
db.prepare("INSERT INTO audit_log (action, summary) VALUES ('x','y')").run();
let blocked = 0;
for (const sql of ["UPDATE audit_log SET summary='z'", "DELETE FROM audit_log"]) {
  try {
    db.exec(sql);
  } catch {
    blocked++;
  }
}
t("audit_log rejects UPDATE and DELETE", blocked === 2);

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
