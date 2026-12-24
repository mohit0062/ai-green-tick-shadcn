// Plain JS, no "server-only": instrumentation.ts and scripts both load it. Checks the environment once when the server starts.
// Secrets are never printed: a message names the variable and the rule, not the value.
import { z } from "zod";

const flag = z.enum(["0", "1"]).optional();
const intText = (min, max) => z.string().regex(/^\d+$/, "must be a whole number").refine((s) => Number(s) >= min && Number(s) <= max, `must be ${min} to ${max}`).optional();
const email = z.string().regex(/^[^\s@<>]+@[^\s@<>]+$/);

const schema = z.object({
  DATABASE_URL: z.string({ error: "is not set" }).regex(/^postgres(ql)?:\/\//, "must start with postgresql://"),
  ADMIN_SECRET: z.string({ error: "is not set" }).min(32, "must be at least 32 characters"),
  DATABASE_POOL_MAX: intText(1, 100),
  ADMIN_TRUST_PROXY: flag,
  ADMIN_CODE_EDITOR: flag,
  ADMIN_INSECURE_COOKIES: flag,
  FORMS_HOURLY_CAP: intText(1, 100000),
  API_RATE_PUBLIC_PER_MIN: intText(1, 100000),
  API_RATE_USER_PER_MIN: intText(1, 100000),
  BACKUP_RETENTION_COUNT: intText(1, 1000),
  BACKUP_RETENTION_DAYS: intText(0, 3650),
});

/**
 * Returns { errors, warnings } (lists of text). `env.NODE_ENV === "production"` makes the production-only rules errors.
 * Mail: RESEND_API_KEY, LEAD_FROM and LEAD_NOTIFY_TO work together. Some but not all of them means alerts silently never go out, so it is an error.
 */
export function checkEnv(env = process.env) {
  const errors = [];
  const warnings = [];
  const prod = env.NODE_ENV === "production";
  const r = schema.safeParse(env);
  if (!r.success) for (const i of r.error.issues) errors.push(`${i.path.join(".") || "env"} ${i.message}`);

  const mail = ["RESEND_API_KEY", "LEAD_FROM", "LEAD_NOTIFY_TO"];
  const set = mail.filter((k) => (env[k] ?? "").trim() !== "");
  if (set.length > 0 && set.length < 3) errors.push(`lead email needs all of ${mail.join(", ")} (missing: ${mail.filter((k) => !set.includes(k)).join(", ")})`);
  if (env.LEAD_NOTIFY_TO && !env.LEAD_NOTIFY_TO.split(",").every((s) => email.safeParse(s.trim()).success)) errors.push("LEAD_NOTIFY_TO has an address that is not valid");

  if (prod) {
    if (env.ADMIN_CODE_EDITOR === "1") errors.push("ADMIN_CODE_EDITOR=1 must not be set in production");
    if (env.ADMIN_INSECURE_COOKIES === "1") warnings.push("ADMIN_INSECURE_COOKIES=1: cookies are not Secure (only for http on your own computer)");
    if (env.ADMIN_TRUST_PROXY !== "1") warnings.push("ADMIN_TRUST_PROXY is not 1: all visitors share one address for rate limits (set 1 behind your own proxy)");
    if (set.length === 0) warnings.push("lead email is not configured: lead alerts are not sent");
  }
  return { errors, warnings };
}

/** Logs the result. In production an error stops the process at start (fail fast); elsewhere it only warns, so `next dev` still opens. */
export function assertEnv(env = process.env) {
  const { errors, warnings } = checkEnv(env);
  for (const w of warnings) console.warn(`[env] warning: ${w}`);
  if (errors.length) {
    const text = `[env] invalid configuration:\n  - ${errors.join("\n  - ")}`;
    if (env.NODE_ENV === "production") throw new Error(text);
    console.warn(text);
  }
}
