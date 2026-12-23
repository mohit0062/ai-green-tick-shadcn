import { route } from "@/lib/server/http";
import { listPermissions } from "@/lib/server/roles";

export const GET = route({ permission: "roles.read" }, async () => listPermissions());
