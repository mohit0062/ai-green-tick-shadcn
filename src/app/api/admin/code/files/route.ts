import { route } from "@/lib/server/http";
import { assertCodeAccess, listCodeFiles } from "@/lib/server/code/service";

// Names of the files the editor may open. Needs the super admin role and the editor switched on for this Host.
export const GET = route({ permission: "code.edit" }, async ({ req, user }) => {
  assertCodeAccess(req, user!);
  return { files: await listCodeFiles() };
});
