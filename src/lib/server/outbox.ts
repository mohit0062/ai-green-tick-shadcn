import type { Prisma, PrismaClient } from "@prisma/client";
import { getPrisma } from "./core/prisma.mjs";
import { buildLeadMail, getMailer, type LeadInfo, type Mail, type Mailer } from "./mail";

/**
 * Lead email outbox. The lead and its email row are written in ONE transaction, so a lead is never lost to a mail problem.
 * A worker (started by instrumentation.ts every minute, and once after each lead) sends due rows and retries with backoff.
 * No "server-only" import on purpose: instrumentation.ts loads this file.
 */

type Db = PrismaClient | Prisma.TransactionClient;

/** After this many failed tries a row is marked dead and the lead's mail_status becomes "failed". */
export const MAX_ATTEMPTS = 8;
const LOCK_MS = 5 * 60_000;
const BASE_MS = 30_000;
const CAP_MS = 6 * 3_600_000;

/** Wait before try number `attempts + 1`: 1 min, 2 min, 4 min ... capped at 6 h. */
export const backoffMs = (attempts: number): number => Math.min(CAP_MS, BASE_MS * 2 ** Math.max(1, attempts));

/** Queues the alert for a saved lead. Does nothing (returns null) when no real mail provider is configured. Call inside the lead's transaction. */
export async function enqueueLeadMail(db: Db, lead: LeadInfo, env: Record<string, string | undefined> = process.env): Promise<number | null> {
  const { mailer, to } = getMailer(env);
  if (mailer.name === "log") {
    console.log(`[mail] no provider configured, lead #${lead.id} alert not queued`);
    return null;
  }
  const mail = buildLeadMail(lead, to);
  const row = await db.mail_outbox.create({
    data: { submission_id: lead.id, kind: "lead", to_json: mail.to, subject: mail.subject, body_text: mail.text, reply_to: mail.replyTo ?? null },
    select: { id: true },
  });
  return row.id;
}

type Claimed = { id: number; submission_id: number | null; to_json: unknown; subject: string; body_text: string; reply_to: string | null; attempts: number };

/** Takes up to `limit` due rows. FOR UPDATE SKIP LOCKED plus a lock time lets two workers run without sending a mail twice. */
async function claim(db: Db, limit: number): Promise<Claimed[]> {
  return db.$queryRaw<Claimed[]>`
    UPDATE mail_outbox SET status = 'sending', locked_until = now() + ${LOCK_MS / 1000} * interval '1 second'
    WHERE id IN (
      SELECT id FROM mail_outbox
      WHERE (status = 'pending' AND next_attempt_at <= now()) OR (status = 'sending' AND locked_until < now())
      ORDER BY id LIMIT ${limit} FOR UPDATE SKIP LOCKED)
    RETURNING id, submission_id, to_json, subject, body_text, reply_to, attempts`;
}

/** Error text for the log and the table: short, one line, and never an address or a key. */
const safeError = (e: unknown): string =>
  (e instanceof Error ? e.message : "error").replace(/[\r\n]+/g, " ").replace(/\S+@\S+/g, "(address)").replace(/re_[A-Za-z0-9_]+/g, "(key)").slice(0, 200);

async function setLeadStatus(db: Db, id: number | null, status: "sent" | "failed"): Promise<void> {
  if (id !== null) await db.form_submissions.updateMany({ where: { id }, data: { mail_status: status } });
}

export type ProcessResult = { sent: number; retried: number; dead: number };

/** Sends every due row. Never throws for a mail problem. `transport` is for tests; the default is the configured provider. */
export async function processOutbox(opts: { db?: Db; transport?: Mailer; limit?: number } = {}): Promise<ProcessResult> {
  const db = opts.db ?? getPrisma();
  const transport = opts.transport ?? getMailer().mailer;
  const res: ProcessResult = { sent: 0, retried: 0, dead: 0 };
  if (transport.name === "log") return res;
  for (const row of await claim(db, opts.limit ?? 20)) {
    const to = Array.isArray(row.to_json) ? (row.to_json as string[]) : [];
    const mail: Mail = { to, subject: row.subject, text: row.body_text, replyTo: row.reply_to ?? undefined };
    try {
      await transport.send(mail);
      await db.mail_outbox.update({ where: { id: row.id }, data: { status: "sent", sent_at: new Date(), locked_until: null, attempts: row.attempts + 1, last_error: null } });
      await setLeadStatus(db, row.submission_id, "sent");
      res.sent++;
    } catch (e) {
      const attempts = row.attempts + 1;
      const err = safeError(e);
      const dead = attempts >= MAX_ATTEMPTS;
      console.error(`[mail] outbox #${row.id} try ${attempts} failed${dead ? " (giving up)" : ""}: ${err}`);
      await db.mail_outbox.update({
        where: { id: row.id },
        data: { status: dead ? "dead" : "pending", attempts, last_error: err, locked_until: null, next_attempt_at: new Date(Date.now() + backoffMs(attempts)) },
      });
      if (dead) {
        await setLeadStatus(db, row.submission_id, "failed");
        res.dead++;
      } else res.retried++;
    }
  }
  return res;
}

let timer: ReturnType<typeof setInterval> | null = null;

/** Starts the once-a-minute sweep (retries and rows left over from a restart). Called once from instrumentation.ts. */
export function startOutboxWorker(everyMs = 60_000): void {
  if (timer) return;
  const tick = () => void processOutbox().catch((e) => console.error("[mail] worker error:", safeError(e)));
  timer = setInterval(tick, everyMs);
  timer.unref?.();
  setTimeout(tick, 5_000).unref?.();
}
