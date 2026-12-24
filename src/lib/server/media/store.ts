import "server-only";
import crypto from "node:crypto";
import { findMediaUsage } from "./usage.mjs";
import { audit } from "../audit";
import type { Prisma } from "@prisma/client";
import { getDb, iso, tx, type Db } from "../db";
import { badRequest, conflict, notFound } from "../errors";
import { getStorage } from "../storage";
import type { SessionUser } from "../auth";
import { sniffImage, type Sniffed } from "./sniff";
import { stripMetadata } from "./strip";

/** Bytes go through src/lib/server/storage.ts (today ADMIN_DATA_DIR/uploads/<id>.<ext>, outside public/). The public URL is /media/<id>.<ext>. */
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
const SELECT = { id: true, ext: true, mime: true, bytes: true, width: true, height: true, alt: true, original_name: true, created_at: true, created_email: true } as const;
type DbMedia = Prisma.mediaGetPayload<{ select: typeof SELECT }>;

const toRow = (r: DbMedia): MediaRow => ({
  id: r.id,
  ext: r.ext as MediaRow["ext"],
  mime: r.mime,
  bytes: r.bytes,
  width: r.width,
  height: r.height,
  alt: r.alt,
  originalName: r.original_name,
  createdAt: iso(r.created_at)!,
  createdEmail: r.created_email,
  url: `/media/${r.id}.${r.ext}`,
});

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

export async function listMedia(): Promise<MediaRow[]> {
  const rows = await getDb().media.findMany({ orderBy: [{ created_at: "desc" }, { id: "desc" }], take: 1000, select: SELECT });
  return rows.map(toRow);
}

export async function getMedia(id: string, db: Db = getDb()): Promise<MediaRow | null> {
  const r = await db.media.findUnique({ where: { id }, select: SELECT });
  return r ? toRow(r) : null;
}

/** Writes the file (private mode, never overwrites), then the index row and the audit row. The file is removed if the row fails. */
export async function saveMedia(user: SessionUser, ip: string, original: Uint8Array, kind: Sniffed, originalName: string): Promise<MediaRow> {
  // Camera and location data is cut out first. The result is checked again, and the stored size is the cleaned size.
  const bytes = stripMetadata(original);
  const again = sniffImage(bytes);
  if (!again.ok) throw badRequest(again.reason);
  kind = again.value;
  const id = crypto.randomBytes(8).toString("hex");
  const key = `${id}.${kind.ext}`;
  await getStorage().put(key, bytes);
  try {
    const sha = crypto.createHash("sha256").update(bytes).digest("hex");
    const name = cleanDisplayName(originalName);
    await tx(async (db) => {
      await db.media.create({
        data: { id, ext: kind.ext, mime: kind.mime, bytes: bytes.byteLength, width: kind.width, height: kind.height, sha256: sha, original_name: name, created_by: user.id, created_email: user.email },
      });
      await audit({ user, ip, action: "media.upload", targetType: "media", targetId: id, summary: `Uploaded image ${id}.${kind.ext} (${bytes.byteLength} bytes)`, after: { ext: kind.ext, width: kind.width, height: kind.height } }, db);
    });
  } catch (e) {
    await getStorage().delete(key);
    throw e;
  }
  return (await getMedia(id))!;
}

export function setAlt(user: SessionUser, ip: string, id: string, alt: string): Promise<MediaRow> {
  return tx(async (db) => {
    const before = await getMedia(id, db);
    if (!before) throw notFound("Image not found.");
    await db.media.update({ where: { id }, data: { alt } });
    await audit({ user, ip, action: "media.alt", targetType: "media", targetId: id, summary: "Changed alt text", before: { alt: before.alt }, after: { alt } }, db);
    return (await getMedia(id, db))!;
  });
}

/** Where this image's URL is used: sections (draft or published), SEO share images, menus, settings. Old versions are not counted. */
export function mediaUsage(m: { id: string; ext: string }, db: Db = getDb()): Promise<string[]> {
  return findMediaUsage(db, `/media/${m.id}.${m.ext}`);
}

export async function deleteMedia(user: SessionUser, ip: string, id: string): Promise<void> {
  const key = await tx(async (db) => {
    const m = await getMedia(id, db);
    if (!m) throw notFound("Image not found.");
    const used = await mediaUsage(m, db);
    if (used.length) throw conflict(`This image is used by: ${used.join(", ")}. Change those first.`);
    await db.media.delete({ where: { id } });
    await audit({ user, ip, action: "media.delete", targetType: "media", targetId: id, summary: `Deleted image ${id}.${m.ext}`, before: { ext: m.ext, bytes: m.bytes } }, db);
    return `${id}.${m.ext}`;
  });
  await getStorage().delete(key);
}

/** The bytes for a public request, or null. The name must match the strict pattern, so no path can be built from it. */
export async function readMediaFile(name: string): Promise<Buffer | null> {
  const p = parseMediaName(name);
  return p ? getStorage().get(`${p.id}.${p.ext}`) : null;
}
