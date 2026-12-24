#!/usr/bin/env node
// Copy the SQLite database into PostgreSQL. Repeatable: running it again gives the same result (rows are upserted by primary key).
//
//   DATABASE_URL=postgresql://... node scripts/migrate-sqlite-to-pg.mjs --source <copy of app.db> [--verify-only]
//
// Rules:
//  - The source must be a COPY of the database (make one with: sqlite3 data/app.db ".backup '<dest>'"). The script opens it read-only
//    and refuses a path that ends in data/app.db, so the live file is never touched.
//  - The target must already have the schema (npx prisma migrate deploy). Ids are kept and the id counters are moved past them.
//  - Everything runs in one transaction: either all tables are copied or none.
//  - It prints per-table counts on both sides, foreign key checks, and a SHA-256 over every row of each table (values normalised the
//    same way on both sides). Only counts and hashes are printed, never row values.
//  - audit_log is append-only (database triggers), so existing rows are left as they are (ON CONFLICT DO NOTHING).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import pg from "pg";

const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const die = (m) => {
  console.error(m);
  process.exit(1);
};

const source = flag("source");
if (!source) die("Usage: DATABASE_URL=postgresql://... node scripts/migrate-sqlite-to-pg.mjs --source <copy of app.db> [--verify-only]");
const srcPath = path.resolve(source);
if (/(^|[\\/])data[\\/]app\.db$/.test(srcPath)) die("Refusing: that looks like the live data/app.db. Make a copy with sqlite3 .backup and pass the copy.");
if (!fs.existsSync(srcPath)) die(`Source not found: ${srcPath}`);
if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.env.DATABASE_URL) die("DATABASE_URL is not set.");
const verifyOnly = args.includes("--verify-only");

// Parents before children (foreign keys).
const TABLES = [
  ["permissions", ["key"]],
  ["roles", ["id"]],
  ["role_permissions", ["role_id", "permission"]],
  ["users", ["id"]],
  ["sessions", ["id"]],
  ["login_attempts", ["key"]],
  ["audit_log", ["id"]],
  ["sections", ["key"]],
  ["section_versions", ["id"]],
  ["form_submissions", ["id"]],
  ["site_settings", ["key"]],
  ["site_menus", ["name"]],
  ["seo_overrides", ["path"]],
  ["media", ["id"]],
  ["code_file_versions", ["id"]],
  ["backups", ["id"]],
  ["posts", ["id"]],
  ["post_versions", ["id"]],
  ["schema_migrations", ["id"]],
];
/** Tables whose id column is a serial counter. */
const SERIAL = new Set(["roles", "users", "sessions", "audit_log", "section_versions", "form_submissions", "code_file_versions", "backups", "posts", "post_versions"]);
const APPEND_ONLY = new Set(["audit_log"]);

const lite = new DatabaseSync(srcPath, { readOnly: true });
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
pg.types.setTypeParser(20, (v) => Number(v)); // int8 -> number
await client.connect();

const q = (name) => `"${name}"`;
const stableJson = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));

async function targetColumns(table) {
  const r = await client.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1 ORDER BY ordinal_position", [table]);
  if (!r.rowCount) die(`The target has no table ${table}. Run: npx prisma migrate deploy`);
  return r.rows.map((x) => ({ name: x.column_name, type: x.data_type }));
}

/** SQLite value -> value for pg, by the target column type. */
function toPg(v, type) {
  if (v === null || v === undefined) return null;
  if (type === "boolean") return Number(v) !== 0;
  if (type === "integer" || type === "bigint" || type === "smallint") return Number(v);
  return v; // text, timestamptz (ISO text), jsonb (JSON text, cast in SQL)
}

/** A value from either side -> one comparable string. */
function norm(v, type, side) {
  if (v === null || v === undefined) return "~null";
  if (type === "boolean") return v === true || v === 1 || v === 1n || v === "1" ? "1" : "0";
  if (type === "integer" || type === "bigint" || type === "smallint") return String(Number(v));
  if (type.startsWith("timestamp")) return String(side === "pg" ? v.getTime() : Date.parse(v));
  if (type === "jsonb" || type === "json") return stableJson(side === "pg" ? v : JSON.parse(v));
  return String(v);
}

function rowKey(row, pk) {
  return pk.map((c) => String(row[c])).join("\u0001");
}

async function tableHash(side, table, cols, pk) {
  let rows;
  if (side === "pg") rows = (await client.query(`SELECT ${cols.map((c) => q(c.name)).join(", ")} FROM ${q(table)}`)).rows;
  else rows = lite.prepare(`SELECT ${cols.map((c) => q(c.name)).join(", ")} FROM ${q(table)}`).all();
  rows.sort((a, b) => (rowKey(a, pk) < rowKey(b, pk) ? -1 : rowKey(a, pk) > rowKey(b, pk) ? 1 : 0));
  const h = crypto.createHash("sha256");
  for (const r of rows) h.update(cols.map((c) => norm(r[c.name], c.type, side)).join("\u0002") + "\n");
  return { n: rows.length, hash: h.digest("hex").slice(0, 16) };
}

let failed = false;
const bad = (msg) => {
  failed = true;
  console.log("  !! " + msg);
};

try {
  const liteTables = new Set(lite.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all().map((r) => r.name));
  for (const t of liteTables) if (!TABLES.some(([n]) => n === t)) die(`The source has a table this script does not know: ${t}`);
  const meta = {};
  for (const [table, pk] of TABLES) {
    if (!liteTables.has(table)) die(`The source has no table ${table}.`);
    const target = await targetColumns(table);
    const liteCols = new Set(lite.prepare(`PRAGMA table_info(${q(table)})`).all().map((c) => c.name));
    const common = target.filter((c) => liteCols.has(c.name));
    for (const c of liteCols) if (!target.some((t) => t.name === c)) die(`Column ${table}.${c} exists in SQLite but not in PostgreSQL.`);
    for (const c of target) if (!liteCols.has(c.name) && !["created_at", "updated_at", "applied_at", "at"].includes(c.name)) die(`Column ${table}.${c.name} exists in PostgreSQL but not in SQLite.`);
    meta[table] = { pk, cols: common };
  }

  if (!verifyOnly) {
    console.log(`Copying ${srcPath} (read-only) into the target database...`);
    await client.query("BEGIN");
    try {
      for (const [table, pk] of TABLES) {
        const { cols } = meta[table];
        const rows = lite.prepare(`SELECT ${cols.map((c) => q(c.name)).join(", ")} FROM ${q(table)}`).all();
        const placeholders = cols.map((c, i) => `$${i + 1}${c.type === "jsonb" ? "::jsonb" : ""}`).join(", ");
        const nonPk = cols.filter((c) => !pk.includes(c.name));
        const conflict = APPEND_ONLY.has(table) || !nonPk.length ? "DO NOTHING" : `DO UPDATE SET ${nonPk.map((c) => `${q(c.name)} = EXCLUDED.${q(c.name)}`).join(", ")}`;
        const sql = `INSERT INTO ${q(table)} (${cols.map((c) => q(c.name)).join(", ")}) VALUES (${placeholders}) ON CONFLICT (${pk.map(q).join(", ")}) ${conflict}`;
        // shortcut: one INSERT per row. Fine for thousands of rows; batch it if this ever moves millions.
        for (const r of rows) await client.query(sql, cols.map((c) => toPg(r[c.name], c.type)));
        if (SERIAL.has(table)) {
          await client.query(`SELECT setval(pg_get_serial_sequence('${q(table)}', 'id'), COALESCE((SELECT MAX(id) FROM ${q(table)}), 1), (SELECT MAX(id) FROM ${q(table)}) IS NOT NULL)`);
        }
      }
      await client.query("COMMIT");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    }
    console.log("Copy committed.");
  }

  console.log("\nRow counts and content hashes (SQLite = source copy, PG = target)");
  console.log("table                 sqlite      pg   hash");
  for (const [table, pk] of TABLES) {
    const { cols } = meta[table];
    const a = await tableHash("sqlite", table, cols, pk);
    const b = await tableHash("pg", table, cols, pk);
    // Only the seeded permission/role rows may already exist in an empty target; they are upserted, so counts still match.
    const ok = a.n === b.n && a.hash === b.hash;
    console.log(`${table.padEnd(20)} ${String(a.n).padStart(7)} ${String(b.n).padStart(7)}   ${a.hash} ${ok ? "OK" : "MISMATCH (" + b.hash + ")"}`);
    if (!ok) failed = true;
  }

  console.log("\nForeign key checks on the target (orphan rows)");
  const fks = [
    ["role_permissions.role_id -> roles", `SELECT COUNT(*)::int n FROM role_permissions x LEFT JOIN roles y ON y.id = x.role_id WHERE y.id IS NULL`],
    ["role_permissions.permission -> permissions", `SELECT COUNT(*)::int n FROM role_permissions x LEFT JOIN permissions y ON y.key = x.permission WHERE y.key IS NULL`],
    ["users.role_id -> roles", `SELECT COUNT(*)::int n FROM users x LEFT JOIN roles y ON y.id = x.role_id WHERE y.id IS NULL`],
    ["sessions.user_id -> users", `SELECT COUNT(*)::int n FROM sessions x LEFT JOIN users y ON y.id = x.user_id WHERE y.id IS NULL`],
    ["post_versions.post_id -> posts", `SELECT COUNT(*)::int n FROM post_versions x LEFT JOIN posts y ON y.id = x.post_id WHERE y.id IS NULL`],
  ];
  for (const [label, sql] of fks) {
    const n = (await client.query(sql)).rows[0].n;
    console.log(`${label.padEnd(46)} ${n === 0 ? "OK (0 orphans)" : "FAIL (" + n + " orphans)"}`);
    if (n) failed = true;
  }
  const bogus = (await client.query("SELECT conname FROM pg_constraint WHERE convalidated = false")).rowCount;
  console.log(`${"unvalidated constraints".padEnd(46)} ${bogus === 0 ? "OK (0)" : "FAIL (" + bogus + ")"}`);
  if (bogus) failed = true;

  console.log("\nId counters (next id must be above the highest copied id)");
  for (const table of SERIAL) {
    const max = (await client.query(`SELECT COALESCE(MAX(id), 0)::int m FROM ${q(table)}`)).rows[0].m;
    const seqName = (await client.query(`SELECT pg_get_serial_sequence('${q(table)}', 'id') s`)).rows[0].s; // e.g. public."roles_id_seq"
    const seq = (await client.query(`SELECT last_value::int l, is_called c FROM ${seqName}`)).rows[0];
    const next = seq.c ? seq.l + 1 : seq.l;
    const ok = next > max;
    console.log(`${table.padEnd(20)} max id ${String(max).padStart(5)}  next id ${String(next).padStart(5)}  ${ok ? "OK" : "FAIL"}`);
    if (!ok) failed = true;
  }
} finally {
  lite.close();
  await client.end();
}
console.log(failed ? "\nRESULT: FAILED. See the lines marked MISMATCH / FAIL / !!." : "\nRESULT: OK. Counts, hashes, foreign keys and id counters all match.");
process.exit(failed ? 1 : 0);
