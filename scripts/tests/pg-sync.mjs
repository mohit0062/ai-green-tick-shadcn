// Test-only helper: a SYNCHRONOUS query API over PostgreSQL, shaped like node:sqlite's (prepare(sql).get/all/run, exec).
// The old test scripts were written against a synchronous SQLite handle. A worker thread owns the pg connection and the main
// thread blocks on Atomics.wait until the answer is in, so those scripts keep their shape. Never import this from src/.
//   const db = openSyncDb();                       // DATABASE_URL from the environment
//   db.prepare("SELECT id FROM roles WHERE key = ?").get("editor");   // ? placeholders become $1, $2...
import { MessageChannel, Worker, receiveMessageOnPort } from "node:worker_threads";

export function openSyncDb(url = process.env.DATABASE_URL) {
  if (!url) throw new Error("DATABASE_URL is not set (point it at the throwaway test database).");
  const sab = new SharedArrayBuffer(4);
  const flag = new Int32Array(sab);
  const { port1, port2 } = new MessageChannel();
  const worker = new Worker(new URL("./pg-sync-worker.mjs", import.meta.url), { workerData: { url, sab, port: port2 }, transferList: [port2] });
  worker.unref();

  function call(sql, params) {
    Atomics.store(flag, 0, 0);
    worker.postMessage({ sql, params });
    Atomics.wait(flag, 0, 0, 60_000);
    const got = receiveMessageOnPort(port1);
    if (!got) throw new Error("test database did not answer in 60 s");
    if (got.message.error) throw new Error(got.message.error);
    return got.message;
  }
  const toPg = (sql) => {
    let i = 0;
    return sql.replace(/\?/g, () => `$${++i}`);
  };
  return {
    prepare(sql) {
      const text = toPg(sql);
      return {
        get: (...p) => call(text, p).rows[0],
        all: (...p) => call(text, p).rows,
        run: (...p) => {
          const r = call(text, p);
          return { changes: r.rowCount, lastInsertRowid: r.lastId };
        },
      };
    },
    exec(sql) {
      call(sql);
    },
    close() {
      worker.postMessage({ close: true });
      worker.terminate();
    },
  };
}
