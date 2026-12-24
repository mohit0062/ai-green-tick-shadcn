import { badRequest, route } from "@/lib/server/http";
import { listVersions } from "@/lib/server/posts";

export const GET = route<undefined, { id: string }>({ permission: "content.read" }, async ({ params }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad post id.");
  return listVersions(id);
});
