import { route, badRequest } from "@/lib/server/http";
import { assertCodeAccess, listVersions } from "@/lib/server/code/service";

// Version list for one file: ids, kinds, hashes, who and when. The stored text is never returned here.
export const GET = route({ permission: "code.edit" }, async ({ req, user }) => {
  assertCodeAccess(req, user!);
  const p = new URL(req.url).searchParams.get("path");
  if (!p) throw badRequest("Missing path.");
  return { versions: await listVersions(p) };
});
