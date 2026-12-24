import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { route } from "@/lib/server/http";
import { v } from "@/lib/validate";

// Relative paths only, so this cannot be used as an open redirect.
const safePath = (p: string | undefined) => (p && /^\/(?!\/)[^\s\\]*$/.test(p) && !p.startsWith("/api/") ? p : "/");

// POST (never GET: it changes state). Enter needs content.read; exit needs a login.
// The route needs an admin session either way, and getSection() re-checks content.read before showing a draft.
export const POST = route<{ action: "enter" | "exit"; path?: string }, Record<string, string>>(
  { permission: "content.read", form: true, body: v.object({ action: v.oneOf(["enter", "exit"] as const), path: v.optional(v.string({ max: 300 })) }) },
  async ({ body }) => {
    const d = await draftMode();
    if (body.action === "enter") d.enable();
    else d.disable();
    // Relative Location: behind a proxy req.url can hold the internal host.
    return new NextResponse(null, { status: 303, headers: { Location: safePath(body.path) } });
  },
);
