import "server-only";
import crypto from "node:crypto";
import { tx, getDb, nowIso } from "../db";
import { conflict, notFound } from "../errors";
import type { Actor, AuditHook, ContentStore, SectionRecord, VersionMeta } from "./types";

type Row = Record<string, unknown>;
const parse = (s: unknown) => (typeof s === "string" ? JSON.parse(s) : null);
const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);

function rec(r: Row): SectionRecord {
  return {
    key: String(r.key),
    draft: parse(r.draft_json),
    published: parse(r.published_json),
    publishedVersion: r.published_version == null ? null : Number(r.published_version),
    draftUpdatedAt: (r.draft_updated_at as string) ?? null,
    publishedAt: (r.published_at as string) ?? null,
  };
}
function ver(r: Row): VersionMeta {
  return {
    id: Number(r.id),
    sectionKey: String(r.section_key),
    versionNo: Number(r.version_no),
    kind: r.kind as VersionMeta["kind"],
    note: String(r.note ?? ""),
    authorEmail: (r.author_email as string) ?? null,
    createdAt: String(r.created_at),
    hash: String(r.content_hash),
  };
}
const VCOLS = "id, section_key, version_no, kind, note, author_email, created_at, content_hash";

function getRow(db: ReturnType<typeof getDb>, key: string) {
  return db.prepare("SELECT * FROM sections WHERE key = ?").get(key);
}

function addVersion(db: ReturnType<typeof getDb>, key: string, kind: "publish" | "rollback", json: string, note: string, actor: Actor) {
  const next = Number(db.prepare("SELECT COALESCE(MAX(version_no),0)+1 AS n FROM section_versions WHERE section_key = ?").get(key)!.n);
  const r = db
    .prepare(
      "INSERT INTO section_versions (section_key, version_no, kind, content_json, content_hash, note, author_id, author_email) VALUES (?,?,?,?,?,?,?,?)",
    )
    .run(key, next, kind, json, hash(json), note.slice(0, 300), actor?.id ?? null, actor?.email ?? null);
  const id = Number(r.lastInsertRowid);
  return ver(db.prepare(`SELECT ${VCOLS} FROM section_versions WHERE id = ?`).get(id)!);
}

export const sqliteStore: ContentStore = {
  async getSection(key) {
    const r = getRow(getDb(), key);
    return r ? rec(r) : null;
  },
  async listSections() {
    return getDb().prepare("SELECT * FROM sections ORDER BY key").all().map(rec);
  },
  async saveDraft(key, content, actor, audit: AuditHook) {
    return tx((db) => {
      const before = getRow(db, key);
      const json = JSON.stringify(content);
      db.prepare(
        `INSERT INTO sections (key, draft_json, draft_updated_at, draft_updated_by) VALUES (?,?,?,?)
         ON CONFLICT(key) DO UPDATE SET draft_json = excluded.draft_json, draft_updated_at = excluded.draft_updated_at, draft_updated_by = excluded.draft_updated_by`,
      ).run(key, json, nowIso(), actor?.id ?? null);
      audit({
        action: "content.save_draft",
        summary: "Draft saved",
        before: before ? parse(before.draft_json) : null,
        after: content,
      });
      return rec(getRow(db, key)!);
    });
  },
  async publish(key, actor, note, audit) {
    return tx((db) => {
      const r = getRow(db, key);
      if (!r || r.draft_json == null) throw conflict("There is no draft to publish.");
      const v = addVersion(db, key, "publish", String(r.draft_json), note, actor);
      db.prepare("UPDATE sections SET published_json = ?, published_version = ?, published_at = ?, published_by = ? WHERE key = ?").run(
        String(r.draft_json),
        v.id,
        nowIso(),
        actor?.id ?? null,
        key,
      );
      audit({ action: "content.publish", summary: `Published v${v.versionNo}`, before: parse(r.published_json), after: parse(r.draft_json) });
      return { record: rec(getRow(db, key)!), version: v };
    });
  },
  async listVersions(key) {
    return getDb()
      .prepare(`SELECT ${VCOLS} FROM section_versions WHERE section_key = ? ORDER BY version_no DESC LIMIT 200`)
      .all(key)
      .map(ver);
  },
  async getVersionContent(id) {
    const r = getDb().prepare(`SELECT ${VCOLS}, content_json FROM section_versions WHERE id = ?`).get(id);
    return r ? { meta: ver(r), content: parse(r.content_json) } : null;
  },
  async rollback(key, versionId, actor, audit) {
    return tx((db) => {
      const old = db.prepare(`SELECT ${VCOLS}, content_json FROM section_versions WHERE id = ? AND section_key = ?`).get(versionId, key);
      if (!old) throw notFound("Version not found for this section.");
      const cur = getRow(db, key);
      const json = String(old.content_json);
      const v = addVersion(db, key, "rollback", json, `Rollback to v${old.version_no}`, actor);
      const t = nowIso();
      db.prepare(
        `INSERT INTO sections (key, draft_json, published_json, published_version, draft_updated_at, draft_updated_by, published_at, published_by)
         VALUES (?,?,?,?,?,?,?,?)
         ON CONFLICT(key) DO UPDATE SET draft_json = excluded.draft_json, published_json = excluded.published_json, published_version = excluded.published_version,
           draft_updated_at = excluded.draft_updated_at, draft_updated_by = excluded.draft_updated_by, published_at = excluded.published_at, published_by = excluded.published_by`,
      ).run(key, json, json, v.id, t, actor?.id ?? null, t, actor?.id ?? null);
      audit({
        action: "content.rollback",
        summary: `Rolled back to v${old.version_no} (new v${v.versionNo})`,
        before: cur ? parse(cur.published_json) : null,
        after: parse(json),
      });
      return { record: rec(getRow(db, key)!), version: v };
    });
  },
  async deleteSection(key, actor, audit) {
    tx((db) => {
      const r = getRow(db, key);
      if (!r) throw notFound("Section not found.");
      db.prepare("DELETE FROM sections WHERE key = ?").run(key);
      audit({ action: "content.delete", summary: "Section deleted (site uses defaults)", before: { draft: parse(r.draft_json), published: parse(r.published_json) } });
    });
  },
};
