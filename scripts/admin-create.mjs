#!/usr/bin/env node
// Create a user from the command line (this is the ONLY way the first super admin is created).
//
//   npm run admin:create                          -> asks for email, name, password (hidden)
//   ADMIN_EMAIL=a@b.c ADMIN_PASSWORD=... npm run admin:create
//   npm run admin:create -- --random --email a@b.c  -> random password, written to data/admin-initial-password.txt (mode 0600)
//
// Options: --email, --name, --role (super_admin | editor | viewer | custom key; default super_admin), --random
// It also creates ADMIN_SECRET in .env.local when missing. The password is never printed.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { dataDir, openDatabase } from "../src/lib/server/core/open.mjs";
import { checkPasswordStrength, hashPassword } from "../src/lib/server/core/password.mjs";

const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : undefined;
};

function ensureSecret() {
  if (process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.length >= 32) return;
  const file = path.resolve(".env.local");
  const cur = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const m = cur.match(/^ADMIN_SECRET=(.*)$/m);
  if (m && m[1].trim().length >= 32) return;
  const secret = crypto.randomBytes(48).toString("base64url");
  const next = m ? cur.replace(/^ADMIN_SECRET=.*$/m, `ADMIN_SECRET=${secret}`) : `${cur}${cur && !cur.endsWith("\n") ? "\n" : ""}ADMIN_SECRET=${secret}\n`;
  fs.writeFileSync(file, next, { mode: 0o600 });
  console.log("Created ADMIN_SECRET in .env.local (restart the server if it is running).");
}

function ask(q, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => {
        if (s.includes(q)) rl.output.write(s);
      };
    }
    rl.question(q, (a) => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(a);
    });
  });
}

const email = (flag("email") || process.env.ADMIN_EMAIL || (await ask("Email: "))).trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("That is not a valid email.");
  process.exit(1);
}
const name = (flag("name") || process.env.ADMIN_NAME || email.split("@")[0]).trim();
const roleKey = flag("role") || "super_admin";
let password = process.env.ADMIN_PASSWORD;
let random = false;
if (args.includes("--random")) {
  password = crypto.randomBytes(18).toString("base64url");
  random = true;
} else if (!password) {
  password = await ask("Password (12+ characters, hidden): ", true);
  const again = await ask("Repeat password: ", true);
  if (password !== again) {
    console.error("Passwords do not match.");
    process.exit(1);
  }
}
const weak = checkPasswordStrength(password);
if (weak) {
  console.error(weak);
  process.exit(1);
}

ensureSecret();
const db = openDatabase();
const role = db.prepare("SELECT id FROM roles WHERE key = ?").get(roleKey);
if (!role) {
  console.error(`Unknown role "${roleKey}".`);
  process.exit(1);
}
if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(email)) {
  console.error("A user with this email already exists.");
  process.exit(1);
}
const hash = await hashPassword(password);
const r = db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, name, hash, role.id);
db.prepare("INSERT INTO audit_log (action, target_type, target_id, summary, user_email) VALUES (?,?,?,?,?)").run(
  "users.create_cli",
  "user",
  String(r.lastInsertRowid),
  `Created ${email} (${roleKey}) from the command line`,
  "cli",
);
console.log(`Created ${roleKey} user ${email}.`);
if (random) {
  const f = path.join(dataDir(), "admin-initial-password.txt");
  fs.writeFileSync(f, `${email}\n${password}\n`, { mode: 0o600 });
  fs.chmodSync(f, 0o600);
  console.log(`Password written to ${f} (mode 0600, gitignored). Read it there, then delete the file.`);
}
db.close();
