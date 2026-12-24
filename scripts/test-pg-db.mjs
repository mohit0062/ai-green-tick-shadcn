// Create (or drop and re-create) a database on the throwaway test Postgres. Usage: node scripts/test-pg-db.mjs <name> [--fresh]
// Dev/test only. Connects as the trust-auth superuser "ais" on 127.0.0.1:55432 (override with TEST_PG_URL).
import pg from "pg";

const name = process.argv[2];
if (!name || !/^[a-z0-9_]{1,40}$/.test(name)) {
  console.error("usage: test-pg-db.mjs <name: a-z 0-9 _> [--fresh]");
  process.exit(2);
}
const admin = new pg.Client({ connectionString: process.env.TEST_PG_URL || "postgresql://ais@127.0.0.1:55432/postgres" });
await admin.connect();
const exists = (await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [name])).rowCount > 0;
if (exists && process.argv.includes("--fresh")) {
  await admin.query(`DROP DATABASE "${name}" WITH (FORCE)`);
}
if (!exists || process.argv.includes("--fresh")) await admin.query(`CREATE DATABASE "${name}"`);
await admin.end();
console.log(`database ${name} ready`);
