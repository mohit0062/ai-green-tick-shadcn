// Worker for pg-sync.mjs: owns one pg connection and answers queries from the main thread. Test-only.
import { workerData, parentPort } from "node:worker_threads";
import pg from "pg";

const { url, sab, port } = workerData;
const flag = new Int32Array(sab);

// Return the same JS shapes the old SQLite helper returned, so the test scripts read the same way:
// int8 -> number, json/jsonb -> JSON text, timestamptz -> ISO text, boolean -> 1/0.
const types = {
  getTypeParser: (oid, fmt) => {
    if (oid === 20) return (v) => Number(v);
    if (oid === 114 || oid === 3802) return (v) => v;
    if (oid === 1184 || oid === 1114) return (v) => new Date(v).toISOString();
    if (oid === 16) return (v) => (v === "t" || v === "true" ? 1 : 0);
    return pg.types.getTypeParser(oid, fmt);
  },
};
const client = new pg.Client({ connectionString: url, types });
const ready = client.connect();

parentPort.on("message", async (m) => {
  let out;
  try {
    await ready;
    const res = m.close ? await client.end().then(() => ({ rows: [], rowCount: 0 })) : await client.query(m.sql, m.params);
    const first = res.rows?.[0];
    out = { rows: res.rows ?? [], rowCount: res.rowCount ?? 0, lastId: first && typeof first.id === "number" ? first.id : null };
  } catch (e) {
    out = { error: e instanceof Error ? e.message : String(e) };
  }
  port.postMessage(out);
  Atomics.store(flag, 0, 1);
  Atomics.notify(flag, 0);
});
