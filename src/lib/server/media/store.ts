import "server-only";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { dataDir } from "../core/open.mjs";
import { audit } from "../audit";
import { getDb, tx } from "../db";
import { conflict, notFound } from "../errors";
import type { SessionUser } from "../auth";
import type { Sniffed } from "./sniff";

/** Files live at ADMIN_DATA_DIR/uploads/<id>.<ext>, outside public/. The public URL is /media/<id>.<ext>. */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export type MediaRow = {
  id: string;
  ext: "png" | "jpg" | "webp" | "gif";
  mime: string;
  bytes: number;
  width: number;
  height: number;
  alt: string;
  originalName: string;
  createdAt: string;
  createdEmail: string | null;
  url: string;
};

const NAME = /^([0-9a-f]{16})\.(png|jpg|webp|gif)$/;
const COLS = "id, ext, mime, bytes, width, height, alt, original_name, created_at, created_email";

type DbMedia = {
  id: string;
  ext: MediaRow["ext"];
  mime: string;
  bytes: number;
  width: number;
  height: number;
  alt: string;
  original_name: string;
  created_at: string;
  created_email: string | null;
};

const toRow = (r: DbMedia): MediaRow => ({
  id: r.id,
  ext: r.ext,
  mime: r.mime,
  bytes: r.bytes,
  width: r.width,
  height: r.height,
  alt: r.alt,
  originalName: r.original_name,
  createdAt: r.created_at,
  createdEmail: r.created_email,
  url: `/media/${r.id}.${r.ext}`,
});

export function uploadsDir(): string {
  return path.join(dataDir(), "uploads");
}

/** `abc123....png` -> parts, or null when the name is not one this store could have made. */
export function parseMediaName(name: string): { id: string; ext: MediaRow["ext"] } | null {
  const m = NAME.exec(name);
  return m ? { id: m[1], ext: m[2] as MediaRow["ext"] } : null;
}

/** A name for display only: no path parts, no control characters, capped. It is never used to build a path. */
export function cleanDisplayName(raw: string): string {
  const base = raw.split(/[\\/]/).pop() ?? "";
  return base.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120);
}

export function listMedia(): MediaRow[] {
  const rows = getDb().prepare(`SELECT ${COLS} FROM media ORDER BY created_at DESC, id DESC LIMIT 1000`).all() as unknown as DbMedia[];
  return rows.map(toRow);
}

export function getMedia(id: string): MediaRow | null {
  const r = getDb().prepare(`SELECT ${COLS} FROM media WHERE id = ?`).get(id) as unknown as DbMedia | undefined;
  return r ? toRow(r) : null;
}

/** Writes the file (private mode, never overwrites), then the index row and the audit row. The file is removed if the row fails. */
export function saveMedia(user: SessionUser, ip: string, bytes: Uint8Array, kind: Sniffed, originalName: string): MediaRow {
  const id = crypto.randomBytes(8).toString("hex");
  const dir = uploadsDir();
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = path.join(dir, `${id}.${kind.ext}`);
  fs.writeFileSync(file, bytes, { flag: "wx", mode: 0o600 });
  try {
    const sha = crypto.createHash("sha256").update(bytes).digest("hex");
    const name = cleanDisplayName(originalName);
    tx((db) => {
      db.prepare(
        "INSERT INTO media (id, ext, mime, bytes, width, height, sha256, original_name, created_by, created_email) VALUES (?,?,?,?,?,?,?,?,?,?)",
      ).run(id, kind.ext, kind.mime, bytes.byteLength, kind.width, kind.height, sha, name, user.id, user.email);
      audit({ user, ip, action: "media.upload", targetType: "media", targetId: id, summary: `Uploaded image ${id}.${kind.ext} (${bytes.byteLength} bytes)`, after: { ext: kind.ext, width: kind.width, height: kind.height } }, db);
    });
  } catch (e) {
    fs.rmSync(file, { force: true });
    throw e;
  }
  return getMedia(id)!;
}

export function setAlt(user: SessionUser, ip: string, id: string, alt: string): MediaRow {
  return tx((db) => {
    const before = getMedia(id);
    if (!before) throw notFound("Image not found.");
    db.prepare("UPDATE media SET alt = ? WHERE id = ?").run(alt, id);
    audit({ user, ip, action: "media.alt", targetType: "media", targetId: id, summary: "Changed alt text", before: { alt: before.alt }, after: { alt } }, db);
    return getMedia(id)!;
  });
}

/** Keys of the sections (draft or published JSON) whose text holds this image's URL. Old versions are not counted. */
export function mediaUsage(m: { id: string; ext: string }): string[] {
  const url = `/media/${m.id}.${m.ext}`;
  const rows = getDb()
    .prepare("SELECT key FROM sections WHERE instr(COALESCE(draft_json, ''), ?) > 0 OR instr(COALESCE(published_json, ''), ?) > 0 ORDER BY key")
    .all(url, url) as unknown as { key: string }[];
  return rows.map((r) => r.key);
}

export function deleteMedia(user: SessionUser, ip: string, id: string): void {
  const file = tx((db) => {
    const m = getMedia(id);
    if (!m) throw notFound("Image not found.");
    const used = mediaUsage(m);
    if (used.length) throw conflict(`This image is used by: ${used.join(", ")}. Change those sections first.`);
    db.prepare("DELETE FROM media WHERE id = ?").run(id);
    audit({ user, ip, action: "media.delete", targetType: "media", targetId: id, summary: `Deleted image ${id}.${m.ext}`, before: { ext: m.ext, bytes: m.bytes } }, db);
    return path.join(uploadsDir(), `${id}.${m.ext}`);
  });
  fs.rmSync(file, { force: true });
}

/** The bytes for a public request, or null. The name must match the strict pattern, so no path can be built from it. */
export function readMediaFile(name: string): Buffer | null {
  const p = parseMediaName(name);
  if (!p) return null;
  try {
    return fs.readFileSync(path.join(uploadsDir(), `${p.id}.${p.ext}`));
  } catch {
    return null;
  }
}
