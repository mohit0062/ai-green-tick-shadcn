// Runs once when the Next.js server starts (not during `next build`).
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;
  const { assertEnv } = await import("./lib/server/core/envcheck.mjs");
  assertEnv();
  const { startOutboxWorker } = await import("./lib/server/outbox");
  startOutboxWorker();
}
