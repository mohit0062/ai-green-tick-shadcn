import "server-only";
import path from "node:path";
import { getDb, tx } from "../db";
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
    return tx((db) => {
      const r = db
        .prepare("INSERT INTO code_file_versions (path, kind, content, sha256, new_sha256, author_id, author_email) VALUES (?,?,?,?,?,?,?)")
        .run(cur.rel, "save", cur.text, cur.sha256, newSha, user.id, user.email);
      writeAtomic(root(), cur.rel, content);
      audit({ user, ip, action: "code.save", targetType: "file", targetId: cur.rel, summary: `Saved ${cur.rel}`, before: { path: cur.rel, shaBefore: cur.sha256 }, after: { path: cur.rel, shaAfter: newSha } }, db);
      return { versionId: Number(r.lastInsertRowid), sha256: newSha };
    });
  });
}

export function listVersions(rel: string): Promise<VersionRow[]> {
  return guard(() => {
    checkRel(rel);
    return getDb()
      .prepare("SELECT id, path, kind, sha256, new_sha256, restored_from, author_email, created_at FROM code_file_versions WHERE path = ? ORDER BY id DESC LIMIT 50")
      .all(rel)
      .map((r) => ({
        id: Number(r.id),
        path: String(r.path),
        kind: String(r.kind),
        sha256: String(r.sha256),
        newSha256: String(r.new_sha256),
        restoredFrom: r.restored_from === null ? null : Number(r.restored_from),
        authorEmail: r.author_email === null ? null : String(r.author_email),
        createdAt: String(r.created_at),
      }));
  });
}

/** Rollback = a new version: the current text is stored, then the chosen old text is written. Nothing is deleted. */
export async function rollbackCodeFile(user: SessionUser, ip: string, versionId: number, password: string) {
  await confirmPassword(user, password, ip);
  return guard(() => {
    const v = getDb().prepare("SELECT id, path, content, sha256 FROM code_file_versions WHERE id = ?").get(versionId);
    if (!v) throw notFound("Version not found.");
    const text = String(v.content);
    if (sha256(Buffer.from(text, "utf8")) !== String(v.sha256)) throw conflict("This stored version does not match its hash.");
    const rel = checkRel(String(v.path));
    const cur = readGuarded(root(), rel);
    const newSha = String(v.sha256);
    return tx((db) => {
      const r = db
        .prepare("INSERT INTO code_file_versions (path, kind, content, sha256, new_sha256, restored_from, author_id, author_email) VALUES (?,?,?,?,?,?,?,?)")
        .run(rel, "rollback", cur.text, cur.sha256, newSha, versionId, user.id, user.email);
      writeAtomic(root(), rel, text);
      audit({ user, ip, action: "code.rollback", targetType: "file", targetId: rel, summary: `Rolled back ${rel} to version ${versionId}`, before: { path: rel, shaBefore: cur.sha256 }, after: { path: rel, shaAfter: newSha } }, db);
      return { versionId: Number(r.lastInsertRowid), sha256: newSha };
    });
  });
}
