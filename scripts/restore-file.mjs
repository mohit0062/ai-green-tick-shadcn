#!/usr/bin/env node
// A way out that does not use Next: put a file back from the code editor's version table.
//   node scripts/restore-file.mjs <path>               lists the stored versions of that file
//   node scripts/restore-file.mjs <path> <versionId>   writes that version's text back (the current text is stored first)
// Uses the same path rules as the editor. Works when the site or /admin is broken. Needs DATABASE_URL (or .env.local)
// and reads ADMIN_CODE_ROOT (default: the current folder). It does not run any code from the files it restores.
import fs from "node:fs";
import { createPrisma } from "../src/lib/server/core/prisma.mjs";
import { CodeError, checkRel, readGuarded, sha256, writeAtomic } from "../src/lib/server/code/core.mjs";

const [rel, idArg] = process.argv.slice(2);
if (!rel) {
  console.error("Usage: node scripts/restore-file.mjs <path> [versionId]");
  process.exit(2);
}
if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const root = process.env.ADMIN_CODE_ROOT || process.cwd();
const db = createPrisma();
try {
  checkRel(rel);
  if (!idArg) {
    const rows = await db.code_file_versions.findMany({
      where: { path: rel },
      orderBy: { id: "desc" },
      take: 50,
      select: { id: true, kind: true, created_at: true, author_email: true, sha256: true },
    });
    if (!rows.length) console.log("No stored versions for this file.");
    for (const r of rows) console.log(`#${r.id}  ${r.kind}  ${r.created_at.toISOString()}  ${r.author_email ?? "-"}  ${r.sha256.slice(0, 12)}`);
  } else {
    const id = Number(idArg);
    const v = Number.isSafeInteger(id) ? await db.code_file_versions.findUnique({ where: { id }, select: { id: true, path: true, content: true, sha256: true } }) : null;
    if (!v || v.path !== rel) throw new Error("No such version for this file.");
    const text = v.content;
    if (sha256(Buffer.from(text, "utf8")) !== v.sha256) throw new Error("The stored version does not match its hash. Nothing was written.");
    const cur = readGuarded(root, rel);
    await db.$transaction(async (tx) => {
      await tx.code_file_versions.create({
        data: { path: rel, kind: "rollback", content: cur.text, sha256: cur.sha256, new_sha256: v.sha256, restored_from: id, author_email: "(restore-file.mjs)" },
      });
      writeAtomic(root, rel, text);
      await tx.audit_log.create({
        data: {
          action: "code.rollback",
          target_type: "file",
          target_id: rel,
          summary: `Rolled back ${rel} to version ${id} (command line)`,
          before_json: JSON.stringify({ path: rel, shaBefore: cur.sha256 }),
          after_json: JSON.stringify({ path: rel, shaAfter: v.sha256 }),
          ip: "cli",
        },
      });
    });
    console.log(`Restored ${rel} from version #${id}.`);
  }
} catch (e) {
  console.error(e instanceof CodeError || e instanceof Error ? e.message : "Failed.");
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
