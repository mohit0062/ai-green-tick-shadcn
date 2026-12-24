/**
 * The only thing the rest of the app knows about content storage.
 * PostgreSQL (Prisma) implements it today (./prisma-store.ts). To change the backend, write another implementation
 * of this interface and return it from getStore() in ./index.ts. Nothing else changes.
 * All methods are async, so callers always `await`.
 */
import type { Db } from "../db";

export type Actor = { id: number; email: string } | null;

export type SectionRecord = {
  key: string;
  draft: unknown | null; // null = no draft saved
  published: unknown | null; // null = never published (site uses defaults)
  publishedVersion: number | null;
  draftUpdatedAt: string | null;
  publishedAt: string | null;
};

export type VersionMeta = {
  id: number;
  sectionKey: string;
  versionNo: number;
  kind: "publish" | "rollback";
  note: string;
  authorEmail: string | null;
  createdAt: string;
  hash: string;
};

export interface ContentStore {
  getSection(key: string): Promise<SectionRecord | null>;
  listSections(): Promise<SectionRecord[]>;
  saveDraft(key: string, content: unknown, actor: Actor, audit: AuditHook): Promise<SectionRecord>;
  /** Publishes the draft (or `content` when given) as a new version. */
  publish(key: string, actor: Actor, note: string, audit: AuditHook): Promise<{ record: SectionRecord; version: VersionMeta }>;
  listVersions(key: string): Promise<VersionMeta[]>;
  getVersionContent(versionId: number): Promise<{ meta: VersionMeta; content: unknown } | null>;
  /** Creates a NEW version copying an old one (history is never rewritten) and makes it live. Draft is set to it too. */
  rollback(key: string, versionId: number, actor: Actor, audit: AuditHook): Promise<{ record: SectionRecord; version: VersionMeta }>;
  /** Removes the section row; the site falls back to defaults. Version history stays. */
  deleteSection(key: string, actor: Actor, audit: AuditHook): Promise<void>;
}

/** Called inside the same transaction as the change so the audit row commits with it. `db` is that transaction's handle. */
export type AuditHook = (a: { action: string; summary: string; before?: unknown; after?: unknown }, db: Db) => Promise<void>;
