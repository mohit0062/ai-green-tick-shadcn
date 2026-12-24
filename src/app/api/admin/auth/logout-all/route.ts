import { route } from "@/lib/server/http";
import { logoutAll } from "@/lib/server/auth";

// Any signed-in user may end all of their own sessions (lost laptop, shared computer).
export const POST = route({ permission: "any" }, async ({ user, ip }) => ({ ended: await logoutAll(user!, ip) }));
