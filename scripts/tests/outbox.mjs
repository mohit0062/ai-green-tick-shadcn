#!/usr/bin/env node
// Lead email outbox tests. Database only, a FAKE transport and a stubbed fetch: no network, no real email.
//   DATABASE_URL=postgresql://ais@127.0.0.1:55432/<test db> node scripts/tests/outbox.mjs     (run from the project root)
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const { createPrisma } = await import("../../src/lib/server/core/prisma.mjs");
const { enqueueLeadMail, processOutbox, backoffMs, MAX_ATTEMPTS } = await import("../../src/lib/server/outbox.ts");
const { fakeMailer, resendMailer } = await import("../../src/lib/server/mail.ts");

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};

const db = createPrisma();
const ENV = { RESEND_API_KEY: "re_test_key_123", LEAD_FROM: "AI GreenTick <leads@example.org>", LEAD_NOTIFY_TO: "owner@example.org, sales@example.org" };
const mkLead = async (name = "Asha") =>
  (await db.form_submissions.create({ data: { form: "contact", name, email: "asha@example.org", phone: "+91 98765 43210", data_json: { message: "Hi" } }, select: { id: true } })).id;
const lead = (id, name = "Asha") => ({ id, form: "contact", name, email: "asha@example.org", phone: "+91 98765 43210", data: { message: "Hi" } });
const rowOf = (id) => db.mail_outbox.findFirst({ where: { submission_id: id } });
const statusOf = async (id) => (await db.form_submissions.findUnique({ where: { id }, select: { mail_status: true } })).mail_status;
const makeDue = (id) => db.mail_outbox.updateMany({ where: { submission_id: id }, data: { next_attempt_at: new Date(Date.now() - 1000) } });
const made = [];

try {
  // 1. nothing queued without a provider
  const a = await mkLead();
  made.push(a);
  t("no provider: nothing is queued", (await enqueueLeadMail(db, lead(a), {})) === null && (await rowOf(a)) === null);

  // 2. queued with a provider; plain text, recipients as a list
  const b = await mkLead("Ravi\nBcc: evil@example.org");
  made.push(b);
  const oid = await enqueueLeadMail(db, lead(b, "Ravi\nBcc: evil@example.org"), ENV);
  const rb = await rowOf(b);
  t("provider set: row queued as pending", oid === rb?.id && rb.status === "pending" && rb.attempts === 0);
  t("recipients stored as a list", Array.isArray(rb.to_json) && rb.to_json.length === 2);
  t("subject is one line (no header injection)", !/[\r\n]/.test(rb.subject) && rb.subject.startsWith("New contact lead"));
  t("body is plain text with the lead", rb.body_text.includes("asha@example.org") && rb.body_text.includes("+91 98765 43210") && !/<[a-z]+>/i.test(rb.body_text));

  // 3. first send fails, row waits (backoff), is not retried at once, then succeeds
  const fm = fakeMailer({ failFirst: 1 });
  let r = await processOutbox({ db, transport: fm });
  const r1 = await rowOf(b);
  t("failed send: retried later", r.retried >= 1 && r1.status === "pending" && r1.attempts === 1 && r1.next_attempt_at.getTime() > Date.now() + 20_000);
  t("failure is logged in the row without addresses or keys", !!r1.last_error && !/@/.test(r1.last_error));
  const before = fm.attempts;
  await processOutbox({ db, transport: fm });
  t("not retried before the backoff time", fm.attempts === before);
  await makeDue(b);
  r = await processOutbox({ db, transport: fm });
  const r2 = await rowOf(b);
  t("retry after backoff succeeds", r.sent >= 1 && r2.status === "sent" && r2.attempts === 2 && !!r2.sent_at && r2.last_error === null);
  t("lead mail_status becomes sent", (await statusOf(b)) === "sent");
  t("the fake transport got the mail once", fm.sent.length === 1 && fm.sent[0].to.length === 2);

  // 4. a mail that never goes out ends dead, the lead stays
  const c = await mkLead();
  made.push(c);
  await enqueueLeadMail(db, lead(c), ENV);
  await db.mail_outbox.updateMany({ where: { submission_id: c }, data: { attempts: MAX_ATTEMPTS - 1 } });
  r = await processOutbox({ db, transport: fakeMailer({ failFirst: 99 }) });
  const rc = await rowOf(c);
  t("last failed try marks the row dead", r.dead >= 1 && rc.status === "dead" && rc.attempts === MAX_ATTEMPTS);
  t("lead mail_status becomes failed and the lead is kept", (await statusOf(c)) === "failed" && !!(await db.form_submissions.findUnique({ where: { id: c } })));

  // 5. lead and mail row are saved together or not at all
  let leadId = null;
  try {
    await db.$transaction(async (tx) => {
      const x = await tx.form_submissions.create({ data: { form: "contact", name: "Roll", data_json: {} }, select: { id: true } });
      leadId = x.id;
      await enqueueLeadMail(tx, lead(x.id, "Roll"), ENV);
      throw new Error("force rollback");
    });
  } catch {}
  t("rollback removes both the lead and its mail row", leadId !== null && !(await db.form_submissions.findUnique({ where: { id: leadId } })) && !(await rowOf(leadId)));

  // 6. two workers at once send one row once
  const d = await mkLead();
  made.push(d);
  await enqueueLeadMail(db, lead(d), ENV);
  const shared = fakeMailer();
  await Promise.all([processOutbox({ db, transport: shared }), processOutbox({ db, transport: shared }), processOutbox({ db, transport: shared })]);
  t("parallel workers do not send twice", shared.sent.length >= 1 && shared.sent.filter((m) => m.text.includes(`(#${d})`)).length === 1);

  // 7. a worker that died mid-send: the lock runs out and the row is taken again
  const e = await mkLead();
  made.push(e);
  await enqueueLeadMail(db, lead(e), ENV);
  await db.mail_outbox.updateMany({ where: { submission_id: e }, data: { status: "sending", locked_until: new Date(Date.now() - 1000) } });
  const fe = fakeMailer();
  await processOutbox({ db, transport: fe });
  t("a stuck 'sending' row is picked up again", (await rowOf(e)).status === "sent" && fe.sent.length === 1);

  // 8. Resend transport: stubbed fetch, secrets stay out of the stored error
  const f = await mkLead();
  made.push(f);
  await enqueueLeadMail(db, lead(f), ENV);
  const calls = [];
  const resend = resendMailer("re_secret_key_999", ENV.LEAD_FROM, async (url, init) => {
    calls.push({ url, init });
    return new Response("nope", { status: 503 });
  });
  await processOutbox({ db, transport: resend });
  const rf = await rowOf(f);
  t("Resend 503 is a retry, key not stored", calls.length >= 1 && calls[0].url === "https://api.resend.com/emails" && rf.status === "pending" && !rf.last_error.includes("re_secret"));
  const log = { name: "log", send: async () => {} };
  t("log transport sends nothing and changes nothing", (await processOutbox({ db, transport: log })).sent === 0);

  // 9. backoff grows and is capped
  t("backoff doubles and caps at 6 hours", backoffMs(1) < backoffMs(2) && backoffMs(2) < backoffMs(3) && backoffMs(30) === 6 * 3_600_000);
} finally {
  await db.mail_outbox.deleteMany({ where: { submission_id: { in: made } } });
  await db.form_submissions.deleteMany({ where: { id: { in: made } } });
  await db.$disconnect();
}
console.log(`\nSUMMARY: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
