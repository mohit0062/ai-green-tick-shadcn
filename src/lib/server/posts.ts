import "server-only";
import crypto from "node:crypto";
import { revalidateTag, unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { Prisma } from "@prisma/client";
import { audit, diffSummary } from "./audit";
import { currentSession, type SessionUser } from "./auth";
import { getDb, iso, tx, type Db } from "./db";
import { badRequest, conflict, notFound } from "./errors";
import { emptyContent, postContentSchema, slugify, slugSchema, type PostContent, type PostType } from "./posts-schema";
import { validate } from "@/lib/validate";

/** One cache tag for every public read of posts. Publish, unpublish, rollback, trash and restore all refresh it. */
export const POSTS_TAG = "posts";
const refresh = () => revalidateTag(POSTS_TAG, { expire: 0 });

type Row = Prisma.postsGetPayload<object>;
type Json = Prisma.InputJsonValue;
const asJson = (v: unknown): Json => JSON.parse(JSON.stringify(v)) as Json;
/** Text form of a stored jsonb value. Draft and published both come out of jsonb, so equal content gives equal text. */
const text = (v: unknown): string => JSON.stringify(v);
const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);
const parse = (v: unknown): PostContent | null => {
  if (v === null || v === undefined) return null;
  // Rows are written only through postContentSchema, and the defaults fill anything a later version adds.
  return { ...emptyContent(), ...(v as Partial<PostContent>) };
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
  const changed = r.status === "published" && hash(text(r.draft_json)) !== hash(text(r.published_json));
  return {
    id: r.id,
    type: r.type as PostType,
    slug: r.slug,
    title: r.title || d.title,
    status: r.status as "draft" | "published",
    hasChanges: changed,
    deleted: r.deleted_at != null,
    publishedAt: iso(r.published_at),
    updatedAt: iso(r.updated_at)!,
    cover: d.cover,
    category: d.category,
  };
}

function full(r: Row): PostFull {
  return { ...summary(r), draft: parse(r.draft_json)!, published: parse(r.published_json), publishedVersion: r.published_version };
}

async function row(db: Db, id: number): Promise<Row> {
  const r = await db.posts.findUnique({ where: { id } });
  if (!r) throw notFound("Post not found.");
  return r;
}

export type ListOpts = { type?: PostType; status?: "draft" | "published" | "trash"; q?: string; limit?: number };

/** shortcut: search runs on the first 1000 rows in JS. Move it into SQL if a site ever has more posts than that. */
export async function listPosts(o: ListOpts = {}): Promise<PostSummary[]> {
  const where: Prisma.postsWhereInput = { deleted_at: o.status === "trash" ? { not: null } : null };
  if (o.type) where.type = o.type;
  if (o.status === "draft" || o.status === "published") where.status = o.status;
  const rows = await getDb().posts.findMany({ where, orderBy: [{ updated_at: "desc" }, { id: "desc" }], take: 1000 });
  let out = rows.map(summary);
  const q = o.q?.trim().toLowerCase();
  if (q) out = out.filter((p) => `${p.title} ${p.slug} ${p.category}`.toLowerCase().includes(q));
  return out.slice(0, Math.min(Math.max(o.limit ?? 200, 1), 1000));
}

export async function getPost(id: number): Promise<PostFull> {
  return full(await row(getDb(), id));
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

async function assertSlugFree(db: Db, type: PostType, slug: string, exceptId?: number) {
  const hit = await db.posts.findFirst({ where: { type, slug, deleted_at: null, id: { not: exceptId ?? 0 } }, select: { id: true } });
  if (hit) throw conflict("Another post already uses this address. Change the address and try again.");
}

const log = (db: Db, user: SessionUser, ip: string, id: number, action: string, text: string, before?: unknown, after?: unknown) =>
  audit({ user, ip, action, targetType: "post", targetId: String(id), summary: `Post #${id}: ${text}${before !== undefined || after !== undefined ? ` (${diffSummary(before, after)})` : ""}`, before, after }, db);

export async function createPost(user: SessionUser, ip: string, type: PostType, slugIn: string | undefined, content: unknown): Promise<PostFull> {
  const c = checkContent(content);
  const slug = checkSlug(slugIn || slugify(c.title) || "post-" + Date.now().toString(36));
  const id = await tx(async (db) => {
    await assertSlugFree(db, type, slug);
    const created = await db.posts.create({ data: { type, slug, title: c.title, draft_json: asJson(c), created_by: user.id, updated_by: user.id }, select: { id: true } });
    await log(db, user, ip, created.id, `${type}.create`, `Created ${type === "blog" ? "blog post" : "case study"} "${c.title.slice(0, 80)}"`);
    return created.id;
  });
  return getPost(id);
}

export async function saveDraft(user: SessionUser, ip: string, id: number, slugIn: string, content: unknown): Promise<PostFull> {
  const c = checkContent(content);
  const slug = checkSlug(slugIn);
  await tx(async (db) => {
    const r = await row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const type = r.type as PostType;
    await assertSlugFree(db, type, slug, id);
    await db.posts.update({ where: { id }, data: { slug, title: c.title, draft_json: asJson(c), updated_at: new Date(), updated_by: user.id } });
    await log(db, user, ip, id, `${type}.save_draft`, "Draft saved", { slug: r.slug, ...parse(r.draft_json) }, { slug, ...c });
  });
  // A live post whose address changed must stop answering at the old address and start at the new one.
  const after = await getPost(id);
  if (after.status === "published") refresh();
  return after;
}

async function addVersion(db: Db, id: number, kind: "publish" | "rollback", json: Json, note: string, user: SessionUser): Promise<number> {
  const max = await db.post_versions.aggregate({ where: { post_id: id }, _max: { version_no: true } });
  const v = await db.post_versions.create({
    data: {
      post_id: id,
      version_no: (max._max.version_no ?? 0) + 1,
      kind,
      content_json: json,
      content_hash: hash(text(json)),
      note: note.slice(0, 300),
      author_id: user.id,
      author_email: user.email,
    },
    select: { id: true },
  });
  return v.id;
}

export async function publishPost(user: SessionUser, ip: string, id: number, note: string): Promise<PostFull> {
  await tx(async (db) => {
    const r = await row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const c = parse(r.draft_json)!;
    // A post with no real text must not go live.
    if (!c.body.length && !c.excerpt) throw conflict("Add some text to the post before you publish it.");
    const json = r.draft_json as Json;
    const vid = await addVersion(db, id, "publish", json, note, user);
    const t = new Date();
    await db.posts.update({
      where: { id },
      data: { status: "published", published_json: json, published_version: vid, published_at: r.published_at ?? t, published_by: user.id, updated_at: t },
    });
    await log(db, user, ip, id, `${r.type}.publish`, "Published", parse(r.published_json), c);
  });
  refresh();
  return getPost(id);
}

export async function unpublishPost(user: SessionUser, ip: string, id: number): Promise<PostFull> {
  await tx(async (db) => {
    const r = await row(db, id);
    if (r.status !== "published") throw conflict("This post is not published.");
    await db.posts.update({ where: { id }, data: { status: "draft", published_json: Prisma.DbNull, published_version: null, updated_at: new Date() } });
    await log(db, user, ip, id, `${r.type}.unpublish`, "Taken off the site (draft kept)");
  });
  refresh();
  return getPost(id);
}

export async function listVersions(id: number): Promise<PostVersion[]> {
  await row(getDb(), id);
  const rows = await getDb().post_versions.findMany({
    where: { post_id: id },
    orderBy: { version_no: "desc" },
    take: 200,
    select: { id: true, version_no: true, kind: true, note: true, author_email: true, created_at: true },
  });
  return rows.map((r) => ({ id: r.id, versionNo: r.version_no, kind: r.kind as PostVersion["kind"], note: r.note, authorEmail: r.author_email, createdAt: iso(r.created_at)! }));
}

/** Makes an old version live again as a NEW version. History is never rewritten. The draft becomes that text too. */
export async function rollbackPost(user: SessionUser, ip: string, id: number, versionId: number): Promise<PostFull> {
  await tx(async (db) => {
    const r = await row(db, id);
    if (r.deleted_at) throw conflict("This post is in the trash. Restore it first.");
    const old = await db.post_versions.findFirst({ where: { id: versionId, post_id: id }, select: { version_no: true, content_json: true } });
    if (!old) throw notFound("Version not found for this post.");
    const json = old.content_json as Json;
    const c = parse(json)!;
    const vid = await addVersion(db, id, "rollback", json, `Rollback to v${old.version_no}`, user);
    const t = new Date();
    await db.posts.update({
      where: { id },
      data: { status: "published", title: c.title, draft_json: json, published_json: json, published_version: vid, published_at: r.published_at ?? t, published_by: user.id, updated_at: t, updated_by: user.id },
    });
    await log(db, user, ip, id, `${r.type}.rollback`, `Rolled back to v${old.version_no}`, parse(r.published_json), c);
  });
  refresh();
  return getPost(id);
}

/** Soft delete: the post leaves the site and the lists, and can be restored. Its address becomes free for a new post. */
export async function trashPost(user: SessionUser, ip: string, id: number): Promise<void> {
  await tx(async (db) => {
    const r = await row(db, id);
    if (r.deleted_at) throw conflict("This post is already in the trash.");
    await db.posts.update({ where: { id }, data: { deleted_at: new Date(), deleted_by: user.id } });
    await log(db, user, ip, id, `${r.type}.delete`, `Moved "${r.title.slice(0, 80)}" to the trash`);
  });
  refresh();
}

export async function restorePost(user: SessionUser, ip: string, id: number): Promise<PostFull> {
  await tx(async (db) => {
    const r = await row(db, id);
    if (!r.deleted_at) throw conflict("This post is not in the trash.");
    await assertSlugFree(db, r.type as PostType, r.slug, id);
    await db.posts.update({ where: { id }, data: { deleted_at: null, deleted_by: null } });
    await log(db, user, ip, id, `${r.type}.restore`, "Restored from the trash");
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
  id: r.id,
  type: r.type as PostType,
  slug: r.slug,
  publishedAt: iso(r.published_at),
  content: parse(useDraft ? r.draft_json : r.published_json)!,
  isDraft: useDraft,
});

const readPublished = unstable_cache(
  async (type: PostType): Promise<PublicPost[]> =>
    (await getDb().posts.findMany({ where: { type, status: "published", deleted_at: null }, orderBy: [{ published_at: "desc" }, { id: "desc" }], take: 500 })).map((r) => pub(r, false)),
  ["posts-list"],
  { tags: [POSTS_TAG] },
);

const readOne = unstable_cache(
  async (type: PostType, slug: string): Promise<PublicPost | null> => {
    const r = await getDb().posts.findFirst({ where: { type, slug, status: "published", deleted_at: null } });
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
      const r = await getDb().posts.findFirst({ where: { type, slug, deleted_at: null } });
      return r ? pub(r, true) : null;
    }
    return await readOne(type, slug);
  } catch {
    return null;
  }
}
