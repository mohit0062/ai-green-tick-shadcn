import { badRequest, route } from "@/lib/server/http";
import { unpublishPost } from "@/lib/server/posts";

export const POST = route<undefined, { id: string }>({ permission: "posts.publish" }, async ({ params, user, ip }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
  return unpublishPost(user!, ip, id);
});
