import { route } from "@/lib/server/http";
import { login } from "@/lib/server/auth";
import { v } from "@/lib/validate";

// Public by design: this is how a session starts. Rate-limited and audited inside login().
export const POST = route(
  { permission: "public", body: v.object({ email: v.string({ min: 1, max: 200 }), password: v.string({ min: 1, max: 200, trim: false }) }) },
  async ({ body, ip }) => {
    const u = await login(body.email, body.password, ip);
    return { user: { email: u.email, name: u.name, role: u.roleKey } };
  },
);
