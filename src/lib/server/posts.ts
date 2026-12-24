import "server-only";
import crypto from "node:crypto";
import { revalidateTag, unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import type { DatabaseSync } from "node:sqlite";
import { audit, diffSummary } from "./audit";
import { currentSession, type SessionUser } from "./auth";
import { getDb, nowIso, tx } from "./db";
import { badRequest, conflict, notFound } from "./errors";
import { emptyContent, postContentSchema, slugify, slugSchema, type PostContent, type PostType } from "./posts-schema";
import { validate } from "@/lib/validate";

/** One cache tag for every public read of posts. Publish, unpublish, rollback, trash and restore all refresh it. */
export const POSTS_TAG = "posts";
const refresh = () => revalidateTag(POSTS_TAG, { expire: 0 });

type Row = Record<string, unknown>;
const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);
const parse = (s: unknown): PostContent | null => {
  if (typeof s !== "string") return null;
  // Rows are written only through postContentSchema, and the defaults fill anything a later version adds.
  return { ...emptyContent(), ...(JSON.parse(s) as Partial<PostContent>) };
};

export type PostSummary = {
  id: number;
  type: PostType;
  slug: string;
  title: string;
  status: "draft" | "published";
  hasChanges: boolean;
  deleted: boolean;
  publishedAt: string | null;
  updatedAt: string;
  cover: string;
  category: string;
};
export type PostFull = PostSummary & { draft: PostContent; published: PostContent | null; publishedVersion: number | null };
export type PostVersion = { id: number; versionNo: number; kind: "publish" | "rollback"; note: string; authorEmail: string | null; createdAt: string };

function summary(r: Row): PostSummary {
  const d = parse(r.draft_json)!;
  const changed = r.status === "published" && hash(String(r.draft_json)) !== hash(String(r.published_json));
  return {
    id: Number(r.id),
    type: r.type as PostType,
    slug: String(r.slug),
    title: String(r.title) || d.title,
    status: r.status as "draft" | "published",
    hasChanges: changed,
    deleted: r.deleted_at != null,
    publishedAt: (r.published_at as string) ?? null,
    updatedAt: String(r.updated_at),
    cover: d.cover,
    category: d.category,
  };
}

function full(r: Row): PostFull {
  return { ...summary(r), draft: parse(r.draft_json)!, published: parse(r.published_json), publishedVersion: r.published_version == null ? null : Number(r.published_version) };
}

function row(db: DatabaseSync, id: number): Row {
  const r = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
  if (!r) throw notFound("Post not found.");
  return r;
}

export type ListOpts = { type?: PostType; status?: "draft" | "published" | "trash"; q?: string; limit?: number };

/** shortcut: search runs on the first 1000 rows in JS. Move it into SQL if a site ever has more posts than that. */
export function listPosts(o: ListOpts = {}): PostSummary[] {
  const w: string[] = [o.status === "trash" ? "deleted_at IS NOT NULL" : "deleted_at IS NULL"];
  const args: (string | number)[] = [];
  if (o.type) {
    w.push("type = ?");
    args.push(o.type);
  }
  if (o.status === "draft" || o.status === "published") {
    w.push("status = ?");
    args.push(o.status);
  }
  const rows = getDb()
    .prepare(`SELECT * FROM posts WHERE ${w.join(" AND ")} ORDER BY updated_at DESC, id DESC LIMIT 1000`)
    .all(...args) as Row[];
  let out = rows.map(summary);
  const q = o.q?.trim().toLowerCase();
  if (q) out = out.filter((p) => `${p.title} ${p.slug} ${p.category}`.toLowerCase().includes(q));
  return out.slice(0, Math.min(Math.max(o.limit ?? 200, 1), 1000));
}

export function getPost(id: number): PostFull {
  return full(row(getDb(), id));
}

function checkContent(content: unknown): PostContent {
  const r = validate(postContentSchema, content);
  if (!r.ok) throw badRequest("Some fields are not valid.", r.errors);
  return r.value;
}

function checkSlug(slug: string): string {
  const r = validate(slugSchema, slug);
  if (!r.ok) throw badRequest("The address is not valid.", r.errors.map((e) => ({ path: "slug", message: e.message })));
  return r.value;
}

function assertSlugFree(db: DatabaseSync, type: PostType, slug: string, exceptId?: number) {
  const hit = db.prepare("SELECT id FROM posts WHERE type = ? AND slug = ? AND deleted_at IS NULL AND id != ?").get(type, slug, exceptId ?? 0);
  if (hit) throw conflict("Another post already uses this address. Change the address and try again.");
}

const log = (db: DatabaseSync, user: SessionUser, ip: string, id: number, action: string, text: string, before?: unknown, after?: unknown) =>
  audit({ user, ip, action, targetType: "post", targetId: String(id), summary: `Post #${id}: ${text}${before !== undefined || after !== undefined ? ` (${diffSummary(before, after)})` : ""}`, before, after }, db);

export function createPost(user: SessionUser, ip: string, type: PostType, slugIn: string | undefined, content: unknown): PostFull {
  const c = checkContent(content);
  const slug = checkSlug(slugIn || slugify(c.title) || "post-" + Date.now().toString(36));
  const id = tx((db) => {
    assertSlugFree(db, type, slug);
    const res = db
      .prepare("INSERT INTO posts (type, slug, title, draft_json, created_by, updated_by) VALUES (?,?,?,?,?,?)")
      .run(type, slug, c.title, JSON.stringify(c), user.id, user.id);
    const nid = Number(res.lastInsertRowid);
    log(db, user, ip, nid, `${type}.create`, `Created ${type === "blog" ? "blog post" : "case study"} "${c.title.slice(0, 80)}"`);
    return nid;
  });
  return getPost(id);
}

export function saveDraft(user: SessionUser, ip: string, id: number, slugIn: string, content: unknown): PostFull {
  const c = checkContent(content);
  const slug = checkSlug(slugIn);
  tx((db) => {
    const r = row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const type = r.type as PostType;
    assertSlugFree(db, type, slug, id);
    db.prepare("UPDATE posts SET slug = ?, title = ?, draft_json = ?, updated_at = ?, updated_by = ? WHERE id = ?").run(slug, c.title, JSON.stringify(c), nowIso(), user.id, id);
    log(db, user, ip, id, `${type}.save_draft`, "Draft saved", { slug: r.slug, ...parse(r.draft_json) }, { slug, ...c });
  });
  // A live post whose address changed must stop answering at the old address and start at the new one.
  if (getPost(id).status === "published") refresh();
  return getPost(id);
}

function addVersion(db: DatabaseSync, id: number, kind: "publish" | "rollback", json: string, note: string, user: SessionUser): number {
  const next = Number((db.prepare("SELECT COALESCE(MAX(version_no),0)+1 AS n FROM post_versions WHERE post_id = ?").get(id) as { n: number }).n);
  const res = db
    .prepare("INSERT INTO post_versions (post_id, version_no, kind, content_json, content_hash, note, author_id, author_email) VALUES (?,?,?,?,?,?,?,?)")
    .run(id, next, kind, json, hash(json), note.slice(0, 300), user.id, user.email);
  return Number(res.lastInsertRowid);
}

export function publishPost(user: SessionUser, ip: string, id: number, note: string): PostFull {
  tx((db) => {
    const r = row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const c = parse(r.draft_json)!;
    // A post with no real text must not go live.
    if (!c.body.length && !c.excerpt) throw conflict("Add some text to the post before you publish it.");
    const json = String(r.draft_json);
    const vid = addVersion(db, id, "publish", json, note, user);
    const t = nowIso();
    db.prepare("UPDATE posts SET status = 'published', published_json = ?, published_version = ?, published_at = COALESCE(published_at, ?), published_by = ?, updated_at = ? WHERE id = ?").run(json, vid, t, user.id, t, id);
    log(db, user, ip, id, `${r.type}.publish`, "Published", parse(r.published_json), c);
  });
  refresh();
  return getPost(id);
}

export function unpublishPost(user: SessionUser, ip: string, id: number): PostFull {
  tx((db) => {
    const r = row(db, id);
    if (r.status !== "published") throw conflict("This post is not published.");
    db.prepare("UPDATE posts SET status = 'draft', published_json = NULL, published_version = NULL, updated_at = ? WHERE id = ?").run(nowIso(), id);
    log(db, user, ip, id, `${r.type}.unpublish`, "Taken off the site (draft kept)");
  });
  refresh();
  return getPost(id);
}

export function listVersions(id: number): PostVersion[] {
  row(getDb(), id);
  return (getDb().prepare("SELECT id, version_no, kind, note, author_email, created_at FROM post_versions WHERE post_id = ? ORDER BY version_no DESC LIMIT 200").all(id) as Row[]).map((r) => ({
    id: Number(r.id),
    versionNo: Number(r.version_no),
    kind: r.kind as PostVersion["kind"],
    note: String(r.note),
    authorEmail: (r.author_email as string) ?? null,
    createdAt: String(r.created_at),
  }));
}

/** Makes an old version live again as a NEW version. History is never rewritten. The draft becomes that text too. */
export function rollbackPost(user: SessionUser, ip: string, id: number, versionId: number): PostFull {
  tx((db) => {
    const r = row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const old = db.prepare("SELECT version_no, content_json FROM post_versions WHERE id = ? AND post_id = ?").get(versionId, id) as Row | undefined;
    if (!old) throw notFound("Version not found for this post.");
    const json = String(old.content_json);
    const c = parse(json)!;
    const vid = addVersion(db, id, "rollback", json, `Rollback to v${old.version_no}`, user);
    const t = nowIso();
    db.prepare("UPDATE posts SET status = 'published', title = ?, draft_json = ?, published_json = ?, published_version = ?, published_at = COALESCE(published_at, ?), published_by = ?, updated_at = ?, updated_by = ? WHERE id = ?").run(c.title, json, json, vid, t, user.id, t, user.id, id);
    log(db, user, ip, id, `${r.type}.rollback`, `Rolled back to v${old.version_no}`, parse(r.published_json), c);
  });
  refresh();
  return getPost(id);
}

/** Soft delete: the post leaves the site and the lists, and can be restored. Its address becomes free for a new post. */
export function trashPost(user: SessionUser, ip: string, id: number): void {
  tx((db) => {
    const r = row(db, id);
    if (r.deleted_at) throw conflict("This post is already in the trash.");
    db.prepare("UPDATE posts SET deleted_at = ?, deleted_by = ? WHERE id = ?").run(nowIso(), user.id, id);
    log(db, user, ip, id, `${r.type}.delete`, `Moved "${String(r.title).slice(0, 80)}" to the trash`);
  });
  refresh();
}

export function restorePost(user: SessionUser, ip: string, id: number): PostFull {
  tx((db) => {
    const r = row(db, id);
    if (!r.deleted_at) throw conflict("This post is not in the trash.");
    assertSlugFree(db, r.type as PostType, String(r.slug), id);
    db.prepare("UPDATE posts SET deleted_at = NULL, deleted_by = NULL WHERE id = ?").run(id);
    log(db, user, ip, id, `${r.type}.restore`, "Restored from the trash");
  });
  refresh();
  return getPost(id);
}

// ---------- public reads

export type PublicPost = { id: number; type: PostType; slug: string; publishedAt: string | null; content: PostContent; isDraft: boolean };

/** True only for a signed-in user with content.read who entered preview. */
async function inPreview(): Promise<boolean> {
  try {
    if (!(await draftMode()).isEnabled) return false;
    const s = await currentSession();
    return !!s && s.user.permissions.has("content.read");
  } catch {
    return false;
  }
}

const pub = (r: Row, useDraft: boolean): PublicPost => ({
  id: Number(r.id),
  type: r.type as PostType,
  slug: String(r.slug),
  publishedAt: (r.published_at as string) ?? null,
  content: parse(useDraft ? r.draft_json : r.published_json)!,
  isDraft: useDraft,
});

const readPublished = unstable_cache(
  async (type: PostType): Promise<PublicPost[]> =>
    (getDb().prepare("SELECT * FROM posts WHERE type = ? AND status = 'published' AND deleted_at IS NULL ORDER BY published_at DESC, id DESC LIMIT 500").all(type) as Row[]).map((r) => pub(r, false)),
  ["posts-list"],
  { tags: [POSTS_TAG] },
);

const readOne = unstable_cache(
  async (type: PostType, slug: string): Promise<PublicPost | null> => {
    const r = getDb().prepare("SELECT * FROM posts WHERE type = ? AND slug = ? AND status = 'published' AND deleted_at IS NULL").get(type, slug) as Row | undefined;
    return r ? pub(r, false) : null;
  },
  ["posts-one"],
  { tags: [POSTS_TAG] },
);

const building = () => process.env.NEXT_PHASE === "phase-production-build";

/** Published posts, newest first. With no DB, or an empty one, returns []. Never throws: the public site must not depend on the admin. */
export async function publishedPosts(type: PostType): Promise<PublicPost[]> {
  if (building()) {
    // A build must not open the database. The cached no-op still puts the `posts` tag on the prerendered page,
    // so publishing (revalidateTag) refreshes /blog and /case-studies, the same way sections do.
    await unstable_cache(async () => ({ v: null }), ["posts-build"], { tags: [POSTS_TAG] })();
    return [];
  }
  try {
    return await readPublished(type);
  } catch {
    return [];
  }
}

/** One post by address. In preview a signed-in editor also sees a draft (and a live post's newer draft). Otherwise only live posts. */
export async function publicPost(type: PostType, slug: string): Promise<PublicPost | null> {
  if (building() || !/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  try {
    if (await inPreview()) {
      const r = getDb().prepare("SELECT * FROM posts WHERE type = ? AND slug = ? AND deleted_at IS NULL").get(type, slug) as Row | undefined;
      return r ? pub(r, true) : null;
    }
    return await readOne(type, slug);
  } catch {
    return null;
  }
}
