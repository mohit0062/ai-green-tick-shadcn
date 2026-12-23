import { route } from "@/lib/server/http";
import { currentSession, csrfFor } from "@/lib/server/auth";

export const GET = route({ permission: "any" }, async ({ user }) => {
  const s = (await currentSession())!;
  return { user: { email: user!.email, name: user!.name, role: user!.roleKey, permissions: [...user!.permissions] }, csrf: csrfFor(s) };
});
