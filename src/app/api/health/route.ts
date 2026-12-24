import { getPrisma } from "@/lib/server/core/prisma.mjs";

export const dynamic = "force-dynamic";

const headers = { "cache-control": "no-store", "content-type": "application/json" };

/** Public health check for Docker and nginx. Says only ok or not: no versions, no error text. */
export async function GET() {
  try {
    await getPrisma().$queryRaw`SELECT 1`;
    return new Response(JSON.stringify({ status: "ok" }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ status: "down" }), { status: 503, headers });
  }
}
