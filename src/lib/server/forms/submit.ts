import "server-only";
import { after } from "next/server";
import { notifyLead } from "../mail";
import { checkToken } from "./guard";
import { saveSubmission, setMailStatus } from "./store";
import { toRecord, type FormKey } from "./schemas";

/** Sends the lead alert after the answer went out. The lead is already saved; a mail problem only sets the "failed" flag. */
async function alertOwner(id: number, form: FormKey, body: Record<string, unknown>): Promise<void> {
  try {
    const r = toRecord(form, body);
    const res = await notifyLead({ id, form, name: r.name, email: r.email, phone: r.phone, data: r.data });
    if (res !== "skipped") await setMailStatus(id, res);
  } catch (e) {
    console.error(`[mail] alert step failed for #${id}: ${e instanceof Error ? e.message : "error"}`);
  }
}

/**
 * Shared step of the public form routes, after the body has passed the form's schema.
 * 1. Honeypot: a filled hidden field means a script. It gets the same answer as a real visitor and nothing is stored.
 * 2. Fill-time token: signed, must be at least a few seconds old.
 * 3. Store. The caps (all visitors together, and per email) are checked in the same transaction.
 * 4. Alert the owner by email after the response (never blocks or loses the lead).
 * No audit row is written here: one per public post would let a script flood the audit log. The submission row is the record.
 */
export async function submit(form: FormKey, body: Record<string, unknown>): Promise<{ received: true }> {
  if (typeof body.hp === "string" && body.hp !== "") return { received: true };
  checkToken(form, String(body.ft));
  const id = await saveSubmission(form, body);
  try {
    after(() => alertOwner(id, form, body));
  } catch {
    // Not inside a request (scripts, tests): run it now without waiting for it.
    void alertOwner(id, form, body);
  }
  return { received: true };
}
