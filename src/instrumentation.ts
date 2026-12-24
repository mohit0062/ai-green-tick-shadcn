// Runs once when the Next.js server starts (not during `next build`).
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;
  const { assertEnv } = await import("./lib/server/core/envcheck.mjs");
  assertEnv();
  const { startOutboxWorker } = await import("./lib/server/outbox");
  startOutboxWorker();
  // Pages and tag state live in the container, so after a re-create the site shows build-time text.
  // Once the server accepts requests, mark everything stale so the next visit reads PostgreSQL.
  // shortcut: one try per start (retries for 60 s); fine for one app container, add a shared cache handler for many.
  if (process.env.REVALIDATE_ON_START === "1") {
    const port = process.env.PORT || "3000";
    const token = process.env.ADMIN_SECRET ?? "";
    let tries = 0;
    const go = () => {
      fetch(`http://127.0.0.1:${port}/api/internal/revalidate`, { method: "POST", headers: { "x-internal-token": token } })
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
        })
        .catch(() => {
          if (++tries < 30) setTimeout(go, 2000).unref();
        });
    };
    setTimeout(go, 2000).unref();
  }
}
