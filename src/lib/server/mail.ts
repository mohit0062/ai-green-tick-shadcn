/**
 * Outgoing mail seam. Two senders:
 *  - log only (default): writes one line to the server log, sends nothing.
 *  - Resend: one fetch to the Resend API, no package. Used only when RESEND_API_KEY, LEAD_NOTIFY_TO and LEAD_FROM are all set.
 * send() throws when the mail was not accepted. The caller decides what to do (lead alerts record "failed" and move on).
 */

export type Mail = { to: string[]; subject: string; text: string; replyTo?: string };
export interface Mailer {
  readonly name: "log" | "resend" | "fake";
  send(mail: Mail): Promise<void>;
}
type Env = Record<string, string | undefined>;
type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

export const logMailer: Mailer = {
  name: "log",
  async send(mail) {
    // No addresses or message text in the log: only that a mail would have gone out.
    console.log(`[mail] log-only mode, not sent: "${mail.subject.slice(0, 80)}" to ${mail.to.length} recipient(s)`);
  },
};

export function resendMailer(key: string, from: string, fetchImpl: FetchLike = fetch): Mailer {
  return {
    name: "resend",
    async send(mail) {
      const res = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to: mail.to, subject: mail.subject, text: mail.text, ...(mail.replyTo ? { reply_to: mail.replyTo } : {}) }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    },
  };
}

/** Comma list -> clean addresses (anything without an @ or with a space is dropped). */
export function parseRecipients(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => /^[^\s@<>]+@[^\s@<>]+$/.test(s));
}

/** Resend when all three variables are set and the recipient list is valid, else log only. */
export function getMailer(env: Env = process.env, fetchImpl?: FetchLike): { mailer: Mailer; to: string[] } {
  const to = parseRecipients(env.LEAD_NOTIFY_TO);
  const key = env.RESEND_API_KEY?.trim();
  const from = env.LEAD_FROM?.trim();
  if (key && from && to.length) return { mailer: resendMailer(key, from, fetchImpl), to };
  return { mailer: logMailer, to };
}

export type LeadInfo = { id: number; form: string; name: string; email: string; phone: string; data: unknown };

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n) + "..." : s);
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();

/** The plain-text "new lead" mail. Header-like text in the visitor's name is flattened to one line. */
export function buildLeadMail(lead: LeadInfo, to: string[]): Mail {
  const fields = JSON.stringify(lead.data, null, 2) ?? "";
  return {
    to,
    subject: clip(`New ${lead.form} lead: ${oneLine(lead.name) || oneLine(lead.email)}`, 150),
    text: [`A new ${lead.form} message arrived (#${lead.id}).`, "", `Name: ${lead.name}`, `Email: ${lead.email}`, `Phone: ${lead.phone}`, "", clip(fields, 4000), "", "Open the admin Forms inbox to read and reply."].join("\n"),
    replyTo: /^[^\s@<>,]+@[^\s@<>,]+$/.test(lead.email) ? lead.email : undefined,
  };
}

/** Test transport: records every mail and never touches the network. `failFirst` makes the first N sends throw. */
export function fakeMailer(opts: { failFirst?: number } = {}): Mailer & { sent: Mail[]; attempts: number } {
  const m = {
    name: "fake" as const,
    sent: [] as Mail[],
    attempts: 0,
    async send(mail: Mail) {
      m.attempts++;
      if (m.attempts <= (opts.failFirst ?? 0)) throw new Error("fake transport: forced failure");
      m.sent.push(mail);
    },
  };
  return m;
}

/** Sends one lead mail right now (no queue). Returns "sent", "failed", or "skipped" when only log mode is on. Never throws. */
export async function notifyLead(lead: LeadInfo, env: Env = process.env, fetchImpl?: FetchLike): Promise<"sent" | "failed" | "skipped"> {
  const { mailer, to } = getMailer(env, fetchImpl);
  const mail = buildLeadMail(lead, to);
  try {
    await mailer.send(mail);
  } catch (e) {
    console.error(`[mail] lead #${lead.id} alert failed: ${e instanceof Error ? e.message : "error"}`);
    return "failed";
  }
  return mailer.name === "resend" ? "sent" : "skipped";
}
