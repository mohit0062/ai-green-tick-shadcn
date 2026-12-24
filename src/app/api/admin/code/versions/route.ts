import { route } from "@/lib/server/http";
import { z } from "zod";
import { assertCodeAccess, listVersions } from "@/lib/server/code/service";

// Version list for one file: ids, kinds, hashes, who and when. The stored text is never returned here.
export const GET = route({ permission: "code.edit", query: z.object({ path: z.string().min(1, "Missing path.").max(300) }) }, async ({ req, user, query }) => {
  assertCodeAccess(req, user!);
  return { versions: await listVersions(query.path) };
});
