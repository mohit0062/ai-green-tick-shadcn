import { badRequest, route } from "@/lib/server/http";
import { restorePost } from "@/lib/server/posts";

export const POST = route<undefined, { id: string }>({ permission: "posts.delete" }, async ({ params, user, ip }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
  return restorePost(user!, ip, id);
});
