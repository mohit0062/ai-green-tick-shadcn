#!/usr/bin/env node
// A way out that does not use Next: put a file back from the code editor's version table.
//   node scripts/restore-file.mjs <path>               lists the stored versions of that file
//   node scripts/restore-file.mjs <path> <versionId>   writes that version's text back (the current text is stored first)
// Uses the same path rules as the editor. Works when the site or /admin is broken. Reads ADMIN_DATA_DIR (default ./data)
// and ADMIN_CODE_ROOT (default: the current folder). It does not run any code from the files it restores.
import { openDatabase } from "../src/lib/server/core/open.mjs";
import { CodeError, checkRel, readGuarded, sha256, writeAtomic } from "../src/lib/server/code/core.mjs";

const [rel, idArg] = process.argv.slice(2);
if (!rel) {
  console.error("Usage: node scripts/restore-file.mjs <path> [versionId]");
  process.exit(2);
}
const root = process.env.ADMIN_CODE_ROOT || process.cwd();
const db = openDatabase();
try {
  checkRel(rel);
  if (!idArg) {
    const rows = db.prepare("SELECT id, kind, created_at, author_email, sha256 FROM code_file_versions WHERE path = ? ORDER BY id DESC LIMIT 50").all(rel);
    if (!rows.length) console.log("No stored versions for this file.");
    for (const r of rows) console.log(`#${r.id}  ${r.kind}  ${r.created_at}  ${r.author_email ?? "-"}  ${String(r.sha256).slice(0, 12)}`);
  } else {
    const id = Number(idArg);
    const v = Number.isSafeInteger(id) ? db.prepare("SELECT id, path, content, sha256 FROM code_file_versions WHERE id = ?").get(id) : undefined;
    if (!v || v.path !== rel) throw new Error("No such version for this file.");
    const text = String(v.content);
    if (sha256(Buffer.from(text, "utf8")) !== v.sha256) throw new Error("The stored version does not match its hash. Nothing was written.");
    const cur = readGuarded(root, rel);
    db.exec("BEGIN IMMEDIATE");
    try {
      db.prepare("INSERT INTO code_file_versions (path, kind, content, sha256, new_sha256, restored_from, author_email) VALUES (?,?,?,?,?,?,?)").run(rel, "rollback", cur.text, cur.sha256, v.sha256, id, "(restore-file.mjs)");
      writeAtomic(root, rel, text);
      db.prepare("INSERT INTO audit_log (action, target_type, target_id, summary, before_json, after_json, ip) VALUES (?,?,?,?,?,?,?)").run(
        "code.rollback",
        "file",
        rel,
        `Rolled back ${rel} to version ${id} (command line)`,
        JSON.stringify({ path: rel, shaBefore: cur.sha256 }),
        JSON.stringify({ path: rel, shaAfter: v.sha256 }),
        "cli",
      );
      db.exec("COMMIT");
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
    console.log(`Restored ${rel} from version #${id}.`);
  }
} catch (e) {
  console.error(e instanceof CodeError || e instanceof Error ? e.message : "Failed.");
  process.exitCode = 1;
} finally {
  db.close();
}
