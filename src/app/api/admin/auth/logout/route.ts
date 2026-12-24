import { route } from "@/lib/server/http";
import { logout } from "@/lib/server/auth";

export const POST = route({ permission: "any" }, async ({ ip }) => {
  await logout(ip);
  return {};
});
