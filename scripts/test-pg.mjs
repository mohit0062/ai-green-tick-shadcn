// Throwaway local Postgres for tests (no Docker). Usage: node scripts/test-pg.mjs start|stop
// Data lives in /tmp/ais-pg-test, port 55432. Dev only (embedded-postgres is a devDependency).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Prefer a real PostgreSQL 17 (TEST_PG_BIN, or ~/.local/pgsql/17/bin) so pg_dump/pg_restore match the server.
// Fallback: the embedded-postgres binaries (a PostgreSQL 19 beta, no pg_dump).
const sys17 = process.env.TEST_PG_BIN || path.join(process.env.HOME || "", ".local", "pgsql", "17", "bin");
const bin = existsSync(path.join(sys17, "initdb")) ? sys17 : path.join(root, "node_modules", "@embedded-postgres", "darwin-arm64", "native", "bin");
const dir = process.env.TEST_PG_DIR || (bin === sys17 ? "/tmp/ais-pg17" : "/tmp/ais-pg-test");
const port = process.env.TEST_PG_PORT || "55432";
const cmd = process.argv[2];

function run(file, args) {
  const r = spawnSync(path.join(bin, file), args, { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (cmd === "start") {
  mkdirSync(dir, { recursive: true });
  if (!existsSync(path.join(dir, "PG_VERSION"))) {
    // trust auth on loopback only; throwaway data, never a real DB
    run("initdb", ["-D", dir, "-U", "ais", "--auth=trust", "-E", "UTF8"]);
  }
  run("pg_ctl", ["-D", dir, "-o", `-p ${port} -c listen_addresses=127.0.0.1`, "-l", path.join(dir, "log.txt"), "-w", "start"]);
} else if (cmd === "stop") {
  run("pg_ctl", ["-D", dir, "-m", "fast", "-w", "stop"]);
} else {
  console.error("usage: test-pg.mjs start|stop");
  process.exit(2);
}
