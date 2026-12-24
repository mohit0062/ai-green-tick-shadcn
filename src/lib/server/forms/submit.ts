import "server-only";
import { after } from "next/server";
import { processOutbox } from "../outbox";
import { attributionFromCookies } from "../leads/attribution";
import { checkToken } from "./guard";
import { saveSubmission } from "./store";
import type { FormKey } from "./schemas";

/** Sends the queued alert after the answer went out. The lead and its mail row are already saved; a mail problem only schedules a retry. */
async function flushOutbox(): Promise<void> {
  try {
    await processOutbox({ limit: 5 });
  } catch (e) {
    console.error(`[mail] outbox step failed: ${e instanceof Error ? e.message : "error"}`);
  }
}

/**
 * Shared step of the public form routes, after the body has passed the form's schema.
 * 1. Honeypot: a filled hidden field means a script. It gets the same answer as a real visitor and nothing is stored.
 * 2. Fill-time token: signed, must be at least a few seconds old.
 * 3. Store. The caps (all visitors together, and per email) are checked in the same transaction, which also queues the alert email.
 * 4. Try to send the queue after the response (never blocks or loses the lead; retries run from the outbox worker).
 * No audit row is written here: one per public post would let a script flood the audit log. The submission row is the record.
 */
export async function submit(form: FormKey, body: Record<string, unknown>, cookieHeader?: string | null): Promise<{ received: true }> {
  if (typeof body.hp === "string" && body.hp !== "") return { received: true };
  checkToken(form, String(body.ft));
  // The campaign cookies come from the visitor's browser, so they are cut and checked before they are stored.
  await saveSubmission(form, body, attributionFromCookies(cookieHeader));
  try {
    after(flushOutbox);
  } catch {
    // Not inside a request (scripts, tests): run it now without waiting for it.
    void flushOutbox();
  }
  return { received: true };
}
