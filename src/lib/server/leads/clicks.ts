import "server-only";
import crypto from "node:crypto";
import { getDb } from "../db";
import { adminSecret } from "../env";
import { allow } from "../ratelimit";

export const CLICK_KINDS = ["whatsapp", "signup", "demo", "sales", "phone", "email"] as const;
export type ClickKind = (typeof CLICK_KINDS)[number];

/** Clicks per minute for one visitor address. Without ADMIN_TRUST_PROXY every visitor shares one address, so keep this high. */
const perMinute = () => (Number.isInteger(Number(process.env.CLICK_RATE_PER_MIN)) && Number(process.env.CLICK_RATE_PER_MIN) > 0 ? Number(process.env.CLICK_RATE_PER_MIN) : 300);

/**
 * The rate-limit key for a visitor. The address is mixed with the secret and only 16 hex characters of the result are kept,
 * so the counter row holds no address. It is never written to click_events.
 */
export const clickLimitKey = (ip: string): string => "rl:clk:" + crypto.createHmac("sha256", adminSecret()).update("click:" + ip).digest("hex").slice(0, 16);

export const allowClick = (ip: string): Promise<boolean> => allow(clickLimitKey(ip), perMinute());

/** Page = the path only, no query and no address of another site. */
export function cleanPage(x: string): string {
  const p = x.split(/[?#]/)[0].replace(/[\u0000-\u001f\u007f\s]/g, "");
  return p.startsWith("/") && !p.startsWith("//") ? p.slice(0, 200) : "";
}

const text = (x: string, max: number) => x.replace(/[\u0000-\u001f\u007f]/g, "").trim().toLowerCase().slice(0, max);

export async function recordClick(c: { kind: ClickKind; page: string; campaign?: string; source?: string }): Promise<void> {
  await getDb().click_events.create({ data: { kind: c.kind, page: cleanPage(c.page) || "/", campaign: text(c.campaign ?? "", 150), source: text(c.source ?? "", 100) } });
}
