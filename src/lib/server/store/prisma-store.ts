import "server-only";
import crypto from "node:crypto";
import type { Prisma } from "@prisma/client";
import { getDb, iso, tx } from "../db";
import { conflict, notFound } from "../errors";
import type { Actor, AuditHook, ContentStore, SectionRecord, VersionMeta } from "./types";

type SectionRow = Prisma.sectionsGetPayload<object>;
type VersionRow = Prisma.section_versionsGetPayload<object>;
type Tx = Prisma.TransactionClient;
type Json = Prisma.InputJsonValue;

/** Section content is jsonb. Reading gives back parsed values (null when the column is NULL). */
const asJson = (v: unknown): Json => JSON.parse(JSON.stringify(v)) as Json;
const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);

function rec(r: SectionRow): SectionRecord {
  return {
    key: r.key,
    draft: r.draft_json ?? null,
    published: r.published_json ?? null,
    publishedVersion: r.published_version,
    draftUpdatedAt: iso(r.draft_updated_at),
    publishedAt: iso(r.published_at),
  };
}
function ver(r: VersionRow): VersionMeta {
  return {
    id: r.id,
    sectionKey: r.section_key,
    versionNo: r.version_no,
    kind: r.kind as VersionMeta["kind"],
    note: r.note ?? "",
    authorEmail: r.author_email,
    createdAt: iso(r.created_at)!,
    hash: r.content_hash,
  };
}

const VMETA = { id: true, section_key: true, version_no: true, kind: true, note: true, author_email: true, created_at: true, content_hash: true } as const;

async function addVersion(db: Tx, key: string, kind: "publish" | "rollback", json: Json, note: string, actor: Actor): Promise<VersionMeta> {
  const max = await db.section_versions.aggregate({ where: { section_key: key }, _max: { version_no: true } });
  const created = await db.section_versions.create({
    data: {
      section_key: key,
      version_no: (max._max.version_no ?? 0) + 1,
      kind,
      content_json: json,
      content_hash: hash(JSON.stringify(json)),
      note: note.slice(0, 300),
      author_id: actor?.id ?? null,
      author_email: actor?.email ?? null,
    },
  });
  return ver(created);
}

export const prismaStore: ContentStore = {
  async getSection(key) {
    const r = await getDb().sections.findUnique({ where: { key } });
    return r ? rec(r) : null;
  },
  async listSections() {
    return (await getDb().sections.findMany({ orderBy: { key: "asc" } })).map(rec);
  },
  async saveDraft(key, content, actor, audit: AuditHook) {
    return tx(async (db) => {
      const before = await db.sections.findUnique({ where: { key } });
      const value = asJson(content);
      const now = new Date();
      const saved = await db.sections.upsert({
        where: { key },
        create: { key, draft_json: value, draft_updated_at: now, draft_updated_by: actor?.id ?? null },
        update: { draft_json: value, draft_updated_at: now, draft_updated_by: actor?.id ?? null },
      });
      await audit(
        {
          action: "content.save_draft",
          summary: "Draft saved",
          before: before?.draft_json ?? null,
          after: content,
        },
        db,
      );
      return rec(saved);
    });
  },
  async publish(key, actor, note, audit) {
    return tx(async (db) => {
      const r = await db.sections.findUnique({ where: { key } });
      if (!r || r.draft_json == null) throw conflict("There is no draft to publish.");
      const draft = r.draft_json as Json;
      const v = await addVersion(db, key, "publish", draft, note, actor);
      const saved = await db.sections.update({
        where: { key },
        data: { published_json: draft, published_version: v.id, published_at: new Date(), published_by: actor?.id ?? null },
      });
      await audit({ action: "content.publish", summary: `Published v${v.versionNo}`, before: r.published_json ?? null, after: r.draft_json }, db);
      return { record: rec(saved), version: v };
    });
  },
  async listVersions(key) {
    return (await getDb().section_versions.findMany({ where: { section_key: key }, orderBy: { version_no: "desc" }, take: 200, select: VMETA })).map((r) =>
      ver(r as VersionRow),
    );
  },
  async getVersionContent(id) {
    const r = await getDb().section_versions.findUnique({ where: { id } });
    return r ? { meta: ver(r), content: r.content_json } : null;
  },
  async rollback(key, versionId, actor, audit) {
    return tx(async (db) => {
      const old = await db.section_versions.findFirst({ where: { id: versionId, section_key: key } });
      if (!old) throw notFound("Version not found for this section.");
      const cur = await db.sections.findUnique({ where: { key } });
      const json = old.content_json as Json;
      const v = await addVersion(db, key, "rollback", json, `Rollback to v${old.version_no}`, actor);
      const t = new Date();
      const data = { draft_json: json, published_json: json, published_version: v.id, draft_updated_at: t, draft_updated_by: actor?.id ?? null, published_at: t, published_by: actor?.id ?? null };
      const saved = await db.sections.upsert({ where: { key }, create: { key, ...data }, update: data });
      await audit(
        {
          action: "content.rollback",
          summary: `Rolled back to v${old.version_no} (new v${v.versionNo})`,
          before: cur?.published_json ?? null,
          after: json,
        },
        db,
      );
      return { record: rec(saved), version: v };
    });
  },
  async deleteSection(key, actor, audit) {
    await tx(async (db) => {
      const r = await db.sections.findUnique({ where: { key } });
      if (!r) throw notFound("Section not found.");
      await db.sections.delete({ where: { key } });
      await audit({ action: "content.delete", summary: "Section deleted (site uses defaults)", before: { draft: r.draft_json ?? null, published: r.published_json ?? null } }, db);
    });
  },
};
