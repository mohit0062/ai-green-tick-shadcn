import "server-only";
import { checkToken } from "./guard";
import { saveSubmission } from "./store";
import type { FormKey } from "./schemas";

/**
 * Shared step of the public form routes, after the body has passed the form's schema.
 * 1. Honeypot: a filled hidden field means a script. It gets the same answer as a real visitor and nothing is stored.
 * 2. Fill-time token: signed, must be at least a few seconds old.
 * 3. Store. The caps (all visitors together, and per email) are checked in the same transaction.
 * No audit row is written here: one per public post would let a script flood the audit log. The submission row is the record.
 */
export function submit(form: FormKey, body: Record<string, unknown>): { received: true } {
  if (typeof body.hp === "string" && body.hp !== "") return { received: true };
  checkToken(form, String(body.ft));
  saveSubmission(form, body);
  return { received: true };
}
