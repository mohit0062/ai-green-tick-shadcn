import { badRequest, route } from "@/lib/server/http";
import { getPost, saveDraft, trashPost } from "@/lib/server/posts";
import { v } from "@/lib/validate";

type P = { id: string };
const idOf = (p: P) => {
  const id = Number(p.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
  return id;
};

export const GET = route<undefined, P>({ permission: "content.read" }, async ({ params }) => getPost(idOf(params)));

// Body: { slug, content }. Saves the draft only; the live post does not change until it is published.
export const PUT = route<{ slug: string; content: unknown }, P>(
  { permission: "posts.edit", body: v.object({ slug: v.string({ max: 80 }), content: v.json({ maxBytes: 300 * 1024 }) as never }) },
  async ({ params, body, user, ip }) => saveDraft(user!, ip, idOf(params), body.slug, body.content),
);

// Soft delete: moves the post to the trash. It can be restored.
export const DELETE = route<undefined, P>({ permission: "posts.delete" }, async ({ params, user, ip }) => {
  await trashPost(user!, ip, idOf(params));
  return { trashed: true };
});
