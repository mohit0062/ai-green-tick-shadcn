import "server-only";
import { redirect } from "next/navigation";
import { currentSession, type Session } from "./auth";

/**
 * Call at the top of every admin page. Each page checks for itself: it does not rely on the layout, because a layout does not re-run on client navigation.
 * No session -> login page. Signed in without `permission` -> the "denied" page.
 */
export async function requirePageSession(permission?: string): Promise<Session> {
  const s = await currentSession();
  if (!s) redirect("/admin/login");
  if (permission && !s.user.permissions.has(permission)) redirect("/admin/denied");
  return s;
}
