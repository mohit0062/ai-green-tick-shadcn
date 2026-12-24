import "server-only";

export function adminSecret(): string {
  const s = process.env.ADMIN_SECRET;
  if (!s || s.length < 32) {
    throw new Error("ADMIN_SECRET is missing or shorter than 32 characters. Run `npm run admin:create` or set it in .env.local.");
  }
  return s;
}

export const isProd = () => process.env.NODE_ENV === "production";
/** Cookies are Secure in production unless explicitly relaxed for local `next start` over http. */
export const secureCookies = () => isProd() && process.env.ADMIN_INSECURE_COOKIES !== "1";
