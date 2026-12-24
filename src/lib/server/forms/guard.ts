import "server-only";
import crypto from "node:crypto";
import { adminSecret } from "../env";
import { badRequest } from "../errors";
import type { FormKey } from "./schemas";

const MIN_FILL_MS = 3_000;
const MAX_AGE_MS = 6 * 60 * 60 * 1000;

const sign = (s: string) => crypto.createHmac("sha256", adminSecret()).update(s).digest("hex");

/** Issued when the form mounts. A person needs a few seconds to fill the form; a script that posts at once does not. */
export function issueToken(form: FormKey): string {
  const ts = String(Date.now());
  return `${ts}.${sign(`form-token:${form}:${ts}`)}`;
}

export function checkToken(form: FormKey, token: string): void {
  const [ts, mac] = token.split(".");
  const age = Date.now() - Number(ts);
  const good = !!ts && !!mac && /^\d+$/.test(ts) && Number.isFinite(age);
  const expected = good ? sign(`form-token:${form}:${ts}`) : "";
  const same = good && mac.length === expected.length && crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected));
  if (!same || age < 0 || age > MAX_AGE_MS) throw badRequest("This form has expired. Reload the page and send it again.");
  if (age < MIN_FILL_MS) throw badRequest("That was too fast. Wait a few seconds and send it again.");
}

/** Stored instead of the address, so repeats can be counted without a second copy of the email in plain text. */
export const dedupeKey = (email: string) => sign("dedupe:" + email.trim().toLowerCase());
