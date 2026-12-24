import "server-only";
import path from "node:path";
import { getDb, iso, tx } from "../db";
import { audit } from "../audit";
import { confirmPassword, type SessionUser } from "../auth";
import { HttpError, conflict, forbidden, notFound } from "../errors";
import { CodeError, checkRel, editorState, listFiles, readGuarded, sha256, syntaxCheck, unifiedDiff, writeAtomic, checkNewText } from "./core.mjs";

/** The folder the editor works in. Normally the project; ADMIN_CODE_ROOT lets tests point it at a temp copy. */
const root = () => path.resolve(/*turbopackIgnore: true*/ process.env.ADMIN_CODE_ROOT || process.cwd());

export type SyntaxResult = { ok: boolean; errors: { line: number; col: number; message: string }[] };
export type VersionRow = { id: number; path: string; kind: string; sha256: string; newSha256: string; restoredFrom: number | null; authorEmail: string | null; createdAt: string };

/** CodeError (status + safe message) becomes the HttpError the route wrapper understands. */
async function guard<T>(fn: () => T | Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof CodeError) throw new HttpError(e.status, e.message);
    throw e;
  }
}

/** Page and API gate: super admin role (checked by key, not by permission) and the editor switched on for this Host. */
export function codeEditorGate(user: SessionUser, host: string | null): { on: boolean; reason: string } {
  if (user.roleKey !== "super_admin") return { on: false, reason: "Only a super admin can use the code editor." };
  return editorState(process.env, host);
}

export function assertCodeAccess(req: Request, user: SessionUser): void {
  const g = codeEditorGate(user, req.headers.get("host"));
  if (!g.on) throw forbidden(g.reason);
}

export const listCodeFiles = (): Promise<string[]> => guard(() => listFiles(root()));

export async function readCodeFile(user: SessionUser, ip: string, rel: string, password: string) {
  await confirmPassword(user, password, ip);
  return guard(() => {
    const f = readGuarded(root(), rel);
    audit({ user, ip, action: "code.read", targetType: "file", targetId: f.rel, summary: `Opened ${f.rel}`, after: { path: f.rel, shaAfter: f.sha256 } });
    return { path: f.rel, content: f.text, sha256: f.sha256, size: f.size };
  });
}

/** Diff of `content` against the file on disk, plus the syntax result. Writes nothing. */
export async function previewCodeFile(user: SessionUser, ip: string, rel: string, content: string, password: string) {
  await confirmPassword(user, password, ip);
  return guard(async () => {
    checkNewText(content);
    const cur = readGuarded(root(), rel);
    const syntax: SyntaxResult = await syntaxCheck(cur.rel, content);
    return { path: cur.rel, baseSha256: cur.sha256, newSha256: sha256(Buffer.from(content, "utf8")), diff: unifiedDiff(cur.text, content), syntax };
  });
}

/** Saves a new text: syntax must pass, the file must still be the one the editor opened, the old text is stored first. */
export async function saveCodeFile(user: SessionUser, ip: string, rel: string, content: string, baseSha: string, password: string) {
  await confirmPassword(user, password, ip);
  return guard(async () => {
    checkNewText(content);
    const cur = readGuarded(root(), rel);
    if (cur.sha256 !== baseSha) throw conflict("The file changed on disk since you opened it. Open it again.");
    const syntax = await syntaxCheck(cur.rel, content);
    if (!syntax.ok) throw new HttpError(422, "The text has syntax errors. Nothing was saved.", syntax.errors.slice(0, 5).map((e) => ({ path: `line ${e.line}`, message: e.message })));
    const newSha = sha256(Buffer.from(content, "utf8"));
    if (newSha === cur.sha256) throw conflict("No change.");
    return tx(async (db) => {
      const r = await db.code_file_versions.create({
        data: { path: cur.rel, kind: "save", content: cur.text, sha256: cur.sha256, new_sha256: newSha, author_id: user.id, author_email: user.email },
        select: { id: true },
      });
      writeAtomic(root(), cur.rel, content);
      await audit({ user, ip, action: "code.save", targetType: "file", targetId: cur.rel, summary: `Saved ${cur.rel}`, before: { path: cur.rel, shaBefore: cur.sha256 }, after: { path: cur.rel, shaAfter: newSha } }, db);
      return { versionId: r.id, sha256: newSha };
    });
  });
}

export function listVersions(rel: string): Promise<VersionRow[]> {
  return guard(async () => {
    checkRel(rel);
    const rows = await getDb().code_file_versions.findMany({
      where: { path: rel },
      orderBy: { id: "desc" },
      take: 50,
      select: { id: true, path: true, kind: true, sha256: true, new_sha256: true, restored_from: true, author_email: true, created_at: true },
    });
    return rows.map((r) => ({
      id: r.id,
      path: r.path,
      kind: r.kind,
      sha256: r.sha256,
      newSha256: r.new_sha256,
      restoredFrom: r.restored_from,
      authorEmail: r.author_email,
      createdAt: iso(r.created_at)!,
    }));
  });
}

/** Rollback = a new version: the current text is stored, then the chosen old text is written. Nothing is deleted. */
export async function rollbackCodeFile(user: SessionUser, ip: string, versionId: number, password: string) {
  await confirmPassword(user, password, ip);
  return guard(async () => {
    const v = await getDb().code_file_versions.findUnique({ where: { id: versionId }, select: { id: true, path: true, content: true, sha256: true } });
    if (!v) throw notFound("Version not found.");
    const text = v.content;
    if (sha256(Buffer.from(text, "utf8")) !== v.sha256) throw conflict("This stored version does not match its hash.");
    const rel = checkRel(v.path);
    const cur = readGuarded(root(), rel);
    const newSha = v.sha256;
    return tx(async (db) => {
      const r = await db.code_file_versions.create({
        data: { path: rel, kind: "rollback", content: cur.text, sha256: cur.sha256, new_sha256: newSha, restored_from: versionId, author_id: user.id, author_email: user.email },
        select: { id: true },
      });
      writeAtomic(root(), rel, text);
      await audit({ user, ip, action: "code.rollback", targetType: "file", targetId: rel, summary: `Rolled back ${rel} to version ${versionId}`, before: { path: rel, shaBefore: cur.sha256 }, after: { path: rel, shaAfter: newSha } }, db);
      return { versionId: r.id, sha256: newSha };
    });
  });
}
