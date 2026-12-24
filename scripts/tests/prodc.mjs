#!/usr/bin/env node
// Production line C tests: metadata strip, storage, mail (stubbed fetch, no network), CSV phone, media in-use, mail_status column.
//   ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/prodc.mjs      (run from the project root)
// Sample images are built in memory. Nothing is sent over the network and no server is started.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { openSyncDb } from "./pg-sync.mjs";
import { createPrisma } from "../../src/lib/server/core/prisma.mjs";
import { findMediaUsage } from "../../src/lib/server/media/usage.mjs";
import { sniffImage } from "../../src/lib/server/media/sniff.ts";
import { stripMetadata } from "../../src/lib/server/media/strip.ts";
import { LocalDiskStorage } from "../../src/lib/server/storage.ts";
import { getMailer, notifyLead, parseRecipients } from "../../src/lib/server/mail.ts";
import { csvCell, toCsv } from "../../src/lib/server/forms/csv.ts";

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};
const has = (buf, text) => Buffer.from(buf).includes(Buffer.from(text, "latin1"));

// ---------- builders
const u32 = (n) => Buffer.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const le32 = (n) => Buffer.from([n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]);
const le24 = (n) => Buffer.from([n & 255, (n >> 8) & 255, (n >> 16) & 255]);
const seg = (marker, body) => Buffer.concat([Buffer.from([0xff, marker, (body.length + 2) >> 8, (body.length + 2) & 255]), body]);
const pchunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  return Buffer.concat([u32(data.length), body, u32(zlib.crc32(body))]);
};
const wchunk = (type, data) => Buffer.concat([Buffer.from(type, "latin1"), le32(data.length), data, data.length & 1 ? Buffer.alloc(1) : Buffer.alloc(0)]);

const PIX = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]);
const jpegWith = (extra) =>
  Buffer.concat([
    Buffer.from([0xff, 0xd8]),
    seg(0xe0, Buffer.from("JFIF\0\x01\x01\0\0\x01\0\x01\0\0", "latin1")),
    ...extra,
    seg(0xc0, Buffer.from([8, 0, 2, 0, 2, 1, 1, 0x11, 0])),
    seg(0xda, Buffer.from([1, 1, 0, 0, 0x3f, 0])),
    PIX,
    Buffer.from([0xff, 0xd9]),
  ]);
const EXIF = seg(0xe1, Buffer.from("Exif\0\0GPSLatitude 12.97 GPSLongitude 77.59", "latin1"));
const XMP = seg(0xe1, Buffer.from("http://ns.adobe.com/xap/1.0/\0<x:xmpmeta>owner Asha</x:xmpmeta>", "latin1"));
const ICC = seg(0xe2, Buffer.from("ICC_PROFILE\0\x01\x01keepme", "latin1"));
const COM = seg(0xfe, Buffer.from("made at home address", "latin1"));

{
  const src = jpegWith([EXIF, XMP, COM, ICC]);
  t("jpeg sample is valid before strip", sniffImage(src).ok === true);
  const out = stripMetadata(src);
  t("jpeg: Exif/GPS gone", !has(out, "GPSLatitude") && !has(out, "Exif"));
  t("jpeg: XMP and comment gone", !has(out, "xmpmeta") && !has(out, "home address"));
  t("jpeg: colour profile and pixels kept", has(out, "ICC_PROFILE") && has(out, "\x01\x02\x03\x04\x05\x06\x07\x08"));
  t("jpeg: still valid, same size read", sniffImage(out).ok === true && sniffImage(out).value.width === 2 && out.length < src.length);
  const clean = jpegWith([]);
  t("jpeg without metadata is unchanged", Buffer.compare(Buffer.from(stripMetadata(clean)), clean) === 0);
}

{
  const ihdr = pchunk("IHDR", Buffer.concat([u32(2), u32(2), Buffer.from([8, 2, 0, 0, 0])]));
  const mk = (mid) =>
    Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), ihdr, ...mid, pchunk("IDAT", Buffer.alloc(8, 1)), pchunk("IEND", Buffer.alloc(0))]);
  const src = mk([pchunk("eXIf", Buffer.from("GPSLatitude")), pchunk("tEXt", Buffer.from("Comment\0secret place")), pchunk("iTXt", Buffer.from("XML:com.adobe.xmp\0owner")), pchunk("tIME", Buffer.alloc(7)), pchunk("gAMA", u32(45455))]);
  t("png sample is valid before strip", sniffImage(src).ok === true);
  const out = stripMetadata(src);
  t("png: eXIf, text, XMP, time chunks gone", !has(out, "eXIf") && !has(out, "GPSLatitude") && !has(out, "secret place") && !has(out, "owner") && !has(out, "tIME"));
  t("png: gAMA and image data kept, still valid", has(out, "gAMA") && has(out, "IDAT") && sniffImage(out).ok === true);
}

{
  const vp8 = wchunk("VP8 ", Buffer.concat([Buffer.from([0, 0, 0, 0x9d, 0x01, 0x2a]), Buffer.alloc(8, 7)]));
  const mk = (flags, tail) => {
    const vp8x = wchunk("VP8X", Buffer.concat([Buffer.from([flags, 0, 0, 0]), le24(1), le24(1)]));
    const body = Buffer.concat([Buffer.from("WEBP"), vp8x, vp8, ...tail]);
    return Buffer.concat([Buffer.from("RIFF"), le32(body.length), body]);
  };
  const src = mk(0x08 | 0x04 | 0x20, [wchunk("EXIF", Buffer.from("GPSLatitude 1")), wchunk("XMP ", Buffer.from("<x>owner</x>")), wchunk("ICCP", Buffer.from("keepicc"))]);
  t("webp sample is valid before strip", sniffImage(src).ok === true);
  const out = Buffer.from(stripMetadata(src));
  t("webp: EXIF and XMP chunks gone", !has(out, "GPSLatitude") && !has(out, "owner") && !has(out, "EXIF"));
  t("webp: profile kept, flags cleared, size field right", has(out, "keepicc") && (out[20] & 0x0c) === 0 && (out[20] & 0x20) === 0x20 && out.readUInt32LE(4) + 8 === out.length);
  t("webp: still valid", sniffImage(out).ok === true);
}

// ---------- storage
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "prodc-store-"));
  const s = new LocalDiskStorage(() => path.join(dir, "up"));
  await s.put("aaaaaaaaaaaaaaaa.png", Buffer.from("one"));
  t("storage: put then get", (await s.get("aaaaaaaaaaaaaaaa.png"))?.toString() === "one");
  t("storage: file mode 600", (fs.statSync(path.join(dir, "up", "aaaaaaaaaaaaaaaa.png")).mode & 0o777) === 0o600);
  let again = false;
  try {
    await s.put("aaaaaaaaaaaaaaaa.png", Buffer.from("two"));
  } catch {
    again = true;
  }
  t("storage: put never overwrites", again && (await s.get("aaaaaaaaaaaaaaaa.png"))?.toString() === "one");
  t("storage: list by prefix", (await s.list("aaaa")).join() === "aaaaaaaaaaaaaaaa.png" && (await s.list("zz")).length === 0);
  t("storage: missing file is null", (await s.get("bbbbbbbbbbbbbbbb.png")) === null);
  let bad = 0;
  for (const k of ["../x.png", "a/b.png", ".hidden", "", "a..b"]) {
    try {
      await s.get(k);
    } catch {
      bad++;
    }
  }
  t("storage: bad keys refused", bad === 5);
  await s.delete("aaaaaaaaaaaaaaaa.png");
  await s.delete("aaaaaaaaaaaaaaaa.png");
  t("storage: delete, and delete again is fine", (await s.get("aaaaaaaaaaaaaaaa.png")) === null);
  console.log("temp folder left for you to remove:", dir);
}

// ---------- mail (stubbed fetch only)
{
  const calls = [];
  const okFetch = async (url, init) => (calls.push({ url, init }), new Response("{}", { status: 200 }));
  const env = { RESEND_API_KEY: "re_test", LEAD_NOTIFY_TO: "owner@example.com, boss@example.com, bad address", LEAD_FROM: "AI GreenTick <leads@example.com>" };
  const lead = { id: 7, form: "contact", name: "Asha\nBcc: x", email: "asha@example.org", phone: "+91 98765 43210", data: { message: "Hi" } };

  t("parseRecipients drops bad entries", parseRecipients("a@b.co, nope, c@d.io").join() === "a@b.co,c@d.io");
  t("mail: log only when variables are missing", getMailer({}).mailer.name === "log" && getMailer({ RESEND_API_KEY: "k", LEAD_FROM: "x@y.z" }).mailer.name === "log" && getMailer({ ...env, LEAD_FROM: "" }).mailer.name === "log");
  t("mail: resend when all three are set", getMailer(env).mailer.name === "resend" && getMailer(env).to.length === 2);

  const logRes = await notifyLead(lead, {}, okFetch);
  t("mail: log mode sends nothing", logRes === "skipped" && calls.length === 0);

  const res = await notifyLead(lead, env, okFetch);
  const sent = calls[0];
  const payload = sent ? JSON.parse(sent.init.body) : {};
  t("mail: sent when Resend says ok", res === "sent" && calls.length === 1);
  t("mail: Resend URL, bearer key, JSON body", sent?.url === "https://api.resend.com/emails" && sent.init.headers.authorization === "Bearer re_test" && payload.from === env.LEAD_FROM && payload.to.length === 2 && payload.reply_to === "asha@example.org");
  t("mail: subject is one line", !/[\r\n]/.test(payload.subject) && payload.subject.startsWith("New contact lead"));
  t("mail: body has the lead", payload.text.includes("asha@example.org") && payload.text.includes("+91 98765 43210") && payload.text.includes("Hi"));

  const failRes = await notifyLead(lead, env, async () => new Response("no", { status: 500 }));
  t("mail: failed on HTTP 500, no throw", failRes === "failed");
  const throwRes = await notifyLead(lead, env, async () => {
    throw new Error("network down");
  });
  t("mail: failed when fetch throws, no throw", throwRes === "failed");
}

// ---------- CSV phone (G28)
{
  t("csv: +91 phone has no leading apostrophe", csvCell("+91 98765 43210", true) === "+91 98765 43210");
  t("csv: bracket phone ok", csvCell("+1 (555) 010-9999", true) === "+1 (555) 010-9999");
  t("csv: formula in phone column still guarded", csvCell("+cmd|' /C calc'!A0", true).startsWith("'") && csvCell("=1+1", true).startsWith("'"));
  t("csv: + in other columns still guarded", csvCell("+91 98765 43210").startsWith("'") && csvCell("@x").startsWith("'"));
  const csv = toCsv([{ id: 1, created_at: "t", form: "contact", status: "new", name: "=evil", email: "a@b.c", phone: "+91 98765 43210", data_json: "{}", consent: 1, updated_at: null, mail_status: "none" }]);
  t("csv: toCsv uses it", csv.includes(",+91 98765 43210,yes,") && csv.includes(",'=evil,"));
}

// ---------- DB: usage scan and mail_status column
{
  const db = openSyncDb(); // DATABASE_URL: a fresh, migrated test database
  const prisma = createPrisma();
  t("mail_status column exists", !!db.prepare("SELECT 1 FROM information_schema.columns WHERE table_name = 'form_submissions' AND column_name = 'mail_status'").get());
  db.prepare("INSERT INTO form_submissions (form, data_json) VALUES ('contact','{}')").run();
  t("mail_status defaults to none", db.prepare("SELECT mail_status m FROM form_submissions").get().m === "none");
  db.prepare("DELETE FROM form_submissions").run();
  const U = "/media/0123456789abcdef.png";
  db.prepare("INSERT INTO seo_overrides (path, og_image) VALUES (?, ?)").run("/pricing", U);
  db.prepare("INSERT INTO site_menus (name, json) VALUES (?, ?)").run("footer", JSON.stringify({ items: [{ href: U }] }));
  db.prepare("INSERT INTO site_settings (key, value_json) VALUES (?, ?)").run("logo", JSON.stringify(U));
  t("in-use scan: SEO image, menu and setting all found", (await findMediaUsage(prisma, U)).join() === "SEO /pricing,menu footer,setting logo");
  db.prepare("DELETE FROM seo_overrides").run();
  db.prepare("DELETE FROM site_menus").run();
  db.prepare("DELETE FROM site_settings").run();
  await prisma.$disconnect();
  db.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
