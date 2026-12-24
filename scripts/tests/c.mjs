#!/usr/bin/env node
// Part C (media) tests. Test images are built in memory; nothing is read from disk or sent with curl.
//   ADMIN_DATA_DIR=$(mktemp -d) node scripts/tests/c.mjs                  -> unit checks of the image sniffer only
//   ADMIN_DATA_DIR=<same dir as the server> BASE=http://localhost:3203 node scripts/tests/c.mjs   -> also the HTTP checks
// HTTP checks run only when the server at BASE answers. Test users get random passwords that are never printed.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { sniffImage } from "../../src/lib/server/media/sniff.ts";

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  if (cond) pass++;
  else fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + extra}`);
};

// ---------- image builders (headers are real; pixel data is a stub because nothing decodes it)
const u32 = (n) => Buffer.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const le16 = (n) => Buffer.from([n & 255, (n >> 8) & 255]);
const le24 = (n) => Buffer.from([n & 255, (n >> 8) & 255, (n >> 16) & 255]);
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  return Buffer.concat([u32(data.length), body, u32(zlib.crc32(body))]);
};
const png = (w = 2, h = 2, extraAfter = Buffer.alloc(0), pad = 0) =>
  Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", Buffer.concat([u32(w), u32(h), Buffer.from([8, 2, 0, 0, 0])])),
    chunk("IDAT", Buffer.alloc(8 + pad, 1)),
    chunk("IEND", Buffer.alloc(0)),
    extraAfter,
  ]);
const jpeg = (w = 2, h = 2, extraAfter = Buffer.alloc(0)) =>
  Buffer.concat([
    Buffer.from([0xff, 0xd8]),
    Buffer.from([0xff, 0xc0, 0x00, 0x0b, 8, (h >> 8) & 255, h & 255, (w >> 8) & 255, w & 255, 1, 1, 0x11, 0]),
    Buffer.from([0xff, 0xd9]),
    extraAfter,
  ]);
const webp = (w = 2, h = 2) => {
  const body = Buffer.concat([Buffer.from("WEBP"), Buffer.from("VP8X"), Buffer.from([10, 0, 0, 0]), Buffer.alloc(4), le24(w - 1), le24(h - 1)]);
  return Buffer.concat([Buffer.from("RIFF"), Buffer.from([body.length & 255, 0, 0, 0]), body]);
};
const gif = (w = 2, h = 2, extraAfter = Buffer.alloc(0)) =>
  Buffer.concat([Buffer.from("GIF89a"), le16(w), le16(h), Buffer.from([0, 0, 0]), Buffer.from([0x3b]), extraAfter]);
const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><script>alert(1)</script></svg>');

// ---------- sniffer, no server needed
const ok = (b) => sniffImage(b).ok;
t("png accepted, size read from header", (() => { const r = sniffImage(png(30, 20)); return r.ok && r.value.ext === "png" && r.value.width === 30 && r.value.height === 20; })());
t("jpeg accepted, size read from header", (() => { const r = sniffImage(jpeg(640, 480)); return r.ok && r.value.ext === "jpg" && r.value.width === 640 && r.value.height === 480; })());
t("webp accepted, size read from header", (() => { const r = sniffImage(webp(100, 50)); return r.ok && r.value.ext === "webp" && r.value.width === 100 && r.value.height === 50; })());
t("gif accepted, size read from header", (() => { const r = sniffImage(gif(7, 9)); return r.ok && r.value.ext === "gif" && r.value.width === 7 && r.value.height === 9; })());
t("SVG rejected", !ok(svg));
t("SVG with a PNG-looking start rejected", !ok(Buffer.concat([Buffer.from("PNG\r\n"), svg])));
t("plain text rejected", !ok(Buffer.from("hello world, not an image at all")));
t("empty input rejected", !ok(Buffer.alloc(0)));
t("PNG with script appended after IEND rejected (polyglot)", !ok(png(2, 2, Buffer.from("<script>alert(1)</script>"))));
t("PNG with a zip appended rejected (polyglot)", !ok(png(2, 2, Buffer.from("PK\x03\x04zipdata"))));
t("JPEG with data appended after the end marker rejected", !ok(jpeg(2, 2, Buffer.from("PK\x03\x04zipdata"))));
t("GIF with data appended after the trailer rejected", !ok(gif(2, 2, Buffer.from("PK\x03\x04zipdata"))));
t("PNG with script text inside a data chunk rejected", !ok(Buffer.concat([png(2, 2).subarray(0, 33), chunk("tEXt", Buffer.from("k\0<script>x</script>")), chunk("IDAT", Buffer.alloc(8, 1)), chunk("IEND", Buffer.alloc(0))])));
t("cut-off PNG rejected", !ok(png(2, 2).subarray(0, 40)));
t("PNG over 8000 px a side rejected", !ok(png(8001, 10)));
t("PNG at 8000 px a side accepted", ok(png(8000, 5000)));
t("PNG over 40 megapixels rejected", !ok(png(7000, 7000)));
t("JPEG over 8000 px rejected", !ok(jpeg(9000, 100)));
t("WebP over 8000 px rejected", !ok(webp(9000, 100)));
t("GIF over 8000 px rejected", !ok(gif(9000, 100)));
t("zero size rejected", !ok(png(0, 10)));

// ---------- in-use scan (needs the throwaway test database in DATABASE_URL; it inserts and removes its own rows)
{
  const { openSyncDb } = await import("./pg-sync.mjs");
  const { createPrisma } = await import("../../src/lib/server/core/prisma.mjs");
  const { findMediaUsage } = await import("../../src/lib/server/media/usage.mjs");
  const mdb = openSyncDb();
  const prisma = createPrisma();
  const use = (u) => findMediaUsage(prisma, u);
  const U = "/media/0123456789abcdef.png";
  t("usage: unused URL -> empty", (await use(U)).length === 0);
  mdb.prepare("INSERT INTO sections (key, draft_json) VALUES (?, ?)").run("t.draft", JSON.stringify({ a: U }));
  mdb.prepare("INSERT INTO sections (key, published_json) VALUES (?, ?)").run("t.pub", JSON.stringify({ a: U }));
  t("usage: draft and published sections found", (await use(U)).join() === "t.draft,t.pub");
  mdb.prepare("DELETE FROM sections").run();
  mdb.prepare("INSERT INTO seo_overrides (path, og_image) VALUES (?, ?)").run("/about", U);
  t("usage: SEO share image found", (await use(U)).join() === "SEO /about");
  mdb.prepare("DELETE FROM seo_overrides").run();
  mdb.prepare("INSERT INTO site_menus (name, json) VALUES (?, ?)").run("header", JSON.stringify({ items: [{ label: "x", href: U }] }));
  t("usage: menu found", (await use(U)).join() === "menu header");
  mdb.prepare("INSERT INTO site_settings (key, value_json) VALUES (?, ?)").run("address", JSON.stringify(`see ${U}`));
  t("usage: setting found", (await use(U)).join() === "menu header,setting address");
  t("usage: other file URL not matched", (await use("/media/ffffffffffffffff.png")).length === 0);
  mdb.prepare("DELETE FROM site_menus").run();
  mdb.prepare("DELETE FROM site_settings").run();
  const src = fs.readFileSync("src/lib/server/media/store.ts", "utf8");
  t("store.ts delete uses the shared scan", src.includes("findMediaUsage(db,") && src.includes("mediaUsage(m, db)"));
  await prisma.$disconnect();
  mdb.close();
}

// ---------- HTTP checks
const BASE = process.env.BASE || "http://localhost:3203";
let up = false;
try {
  up = (await fetch(BASE + "/admin/login", { signal: AbortSignal.timeout(2500) })).status < 500;
} catch {}

if (!up) {
  console.log(`SKIP  HTTP checks: no server answered at ${BASE}`);
} else {
  const { openSyncDb } = await import("./pg-sync.mjs");
  const { hashPassword } = await import("../../src/lib/server/core/password.mjs");
  const db = openSyncDb();
  const rnd = () => crypto.randomBytes(12).toString("base64url") + "Aa1";
  async function mkUser(role, tag) {
    const pw = rnd();
    const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
    const r = db.prepare("SELECT id FROM roles WHERE key = ?").get(role);
    db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, tag, await hashPassword(pw), r.id);
    return { email, pw };
  }

  class Client {
    jar = {};
    csrf = "";
    async req(p, { method = "GET", body, headers = {}, origin = BASE, csrf = true } = {}) {
      const h = { ...headers };
      if (body !== undefined && !h["content-type"]) h["content-type"] = "application/json";
      if (method !== "GET") {
        if (origin) h.origin = origin;
        if (csrf && this.csrf && !("x-csrf-token" in h)) h["x-csrf-token"] = this.csrf;
      }
      const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
      if (cookie) h.cookie = cookie;
      const res = await fetch(BASE + p, { method, headers: h, body, redirect: "manual" });
      for (const c of res.headers.getSetCookie?.() ?? []) {
        const [kv] = c.split(";");
        const i = kv.indexOf("=");
        this.jar[kv.slice(0, i)] = kv.slice(i + 1);
      }
      const bytes = Buffer.from(await res.arrayBuffer());
      let json;
      try {
        json = JSON.parse(bytes.toString("utf8"));
      } catch {}
      return { status: res.status, json, bytes, headers: res.headers };
    }
    async login(u) {
      const r = await this.req("/api/admin/auth/login", { method: "POST", body: JSON.stringify({ email: u.email, password: u.pw }) });
      if (r.status !== 200) return r;
      const me = await this.req("/api/admin/auth/me");
      this.csrf = me.json.data.csrf;
      return r;
    }
    upload(bytes, opts = {}) {
      return this.req("/api/admin/media", { method: "POST", body: bytes, headers: { "content-type": "application/octet-stream", "x-file-name": encodeURIComponent(opts.name ?? "test.png") }, ...opts.req });
    }
  }

  const ed = new Client();
  const vw = new Client();
  const anon = new Client();
  await ed.login(await mkUser("editor", "editor"));
  await vw.login(await mkUser("viewer", "viewer"));
  const uploads = path.join(path.resolve(process.env.ADMIN_DATA_DIR || "data"), "uploads");

  let r = await anon.req("/api/admin/media");
  t("anonymous list -> 401", r.status === 401, r.status);
  r = await anon.upload(png());
  t("anonymous upload -> 401", r.status === 401, r.status);
  r = await anon.req("/api/admin/media/site-images");
  t("anonymous site-images -> 401", r.status === 401, r.status);
  r = await vw.req("/api/admin/media");
  t("viewer list -> 403", r.status === 403, r.status);
  r = await vw.upload(png());
  t("viewer upload -> 403", r.status === 403, r.status);
  r = await vw.req("/api/admin/media/0123456789abcdef", { method: "DELETE" });
  t("viewer delete -> 403", r.status === 403, r.status);
  r = await vw.req("/api/admin/media/0123456789abcdef", { method: "PATCH", body: JSON.stringify({ alt: "x" }) });
  t("viewer alt edit -> 403", r.status === 403, r.status);

  r = await ed.upload(png(), { req: { csrf: false } });
  t("upload without CSRF header -> 403", r.status === 403, r.status);
  r = await ed.upload(png(), { req: { origin: "http://evil.example" } });
  t("upload from a foreign Origin -> 403", r.status === 403, r.status);
  r = await ed.upload(png(), { req: { origin: null } });
  t("upload without Origin -> 403", r.status === 403, r.status);

  const rejected = [
    ["SVG", svg],
    ["SVG sent with an image/png header and .png name", svg],
    ["text file", Buffer.from("just some text, not an image")],
    ["PNG with script appended (polyglot)", png(2, 2, Buffer.from("<script>alert(1)</script>"))],
    ["PNG with a zip appended (polyglot)", png(2, 2, Buffer.from("PK\x03\x04zipdata"))],
    ["PNG 9000 px wide", png(9000, 10)],
    ["PNG 7000 x 7000 (49 MP)", png(7000, 7000)],
    ["empty body", Buffer.alloc(0)],
  ];
  const listUploads = () => (fs.existsSync(uploads) ? fs.readdirSync(uploads).sort().join(",") : "");
  const uploadsBefore = listUploads();
  for (const [name, bytes] of rejected) {
    r = await ed.upload(bytes, { req: { headers: { "content-type": "image/png", "x-file-name": "evil.png" } } });
    t(`upload rejected (400): ${name}`, r.status === 400, r.status);
  }
  r = await ed.upload(png(2, 2, Buffer.alloc(0), 5 * 1024 * 1024));
  t("upload over 5 MB -> 413", r.status === 413, r.status);
  t("nothing was stored for the rejected files", listUploads() === uploadsBefore);

  // a good file under a wrong name and type: the sniffed type decides
  r = await ed.upload(jpeg(40, 30), { name: "photo.png", req: { headers: { "content-type": "image/gif", "x-file-name": "photo.png" } } });
  t("JPEG sent as .png is accepted and stored as jpg", r.status === 200 && r.json.data.ext === "jpg" && r.json.data.url.endsWith(".jpg"), r.status);
  const jid = r.json?.data?.id;
  r = await ed.upload(png(30, 20), { name: "../../etc/passwd.png" });
  t("upload ok, path parts in the file name are ignored", r.status === 200 && !/[\\/]/.test(r.json.data.originalName) && /^\/media\/[0-9a-f]{16}\.png$/.test(r.json.data.url), r.status);
  const m = r.json.data;
  t("size read from header", m.width === 30 && m.height === 20);
  const file = path.join(uploads, `${m.id}.png`);
  t("file stored in ADMIN_DATA_DIR/uploads, mode 600", fs.existsSync(file) && (fs.statSync(file).mode & 0o777) === 0o600);
  t("file is not under public/", !fs.existsSync(path.resolve("public", "media", `${m.id}.png`)) && !fs.existsSync(path.resolve("public", "uploads")));

  // public serving
  r = await anon.req(m.url);
  t("public GET serves the file", r.status === 200 && r.bytes.length > 0, r.status);
  t("served type is image/png, nosniff, CSP default-src none", r.headers.get("content-type") === "image/png" && r.headers.get("x-content-type-options") === "nosniff" && r.headers.get("content-security-policy") === "default-src 'none'");
  r = await anon.req(`/media/${m.id}.jpg`);
  t("wrong extension -> 404", r.status === 404, r.status);
  r = await anon.req("/media/..%2f..%2fapp.db");
  t("path trick -> 404", r.status === 404, r.status);
  r = await anon.req("/media/0123456789abcdef.png");
  t("unknown id -> 404", r.status === 404, r.status);
  r = await anon.req("/media/a/b.png");
  t("two path parts -> 404", r.status === 404, r.status);
  r = await anon.req("/media/x.svg");
  t("svg name -> 404", r.status === 404, r.status);

  // list, alt, site images
  r = await ed.req("/api/admin/media");
  t("editor lists uploads", r.status === 200 && r.json.data.some((x) => x.id === m.id) && r.json.data.some((x) => x.id === jid));
  r = await ed.req(`/api/admin/media/${m.id}`, { method: "PATCH", body: JSON.stringify({ alt: "A test picture" }) });
  t("editor sets alt text", r.status === 200 && r.json.data.alt === "A test picture", r.status);
  r = await ed.req(`/api/admin/media/${m.id}`, { method: "PATCH", body: JSON.stringify({ alt: "x", extra: 1 }) });
  t("unknown field in alt edit -> 400", r.status === 400, r.status);
  r = await ed.req("/api/admin/media/not-an-id", { method: "DELETE" });
  t("bad id -> 400", r.status === 400, r.status);
  r = await ed.req("/api/admin/media/0123456789abcdef", { method: "DELETE" });
  t("unknown id delete -> 404", r.status === 404, r.status);
  r = await ed.req("/api/admin/media/site-images");
  t("site images listed", r.status === 200 && r.json.data.length > 10 && r.json.data.every((x) => x.path.startsWith("/assets/")));
  t("alt change audited", Number(db.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'media.alt' AND target_id = ?").get(m.id).n) === 1);
  t("upload audited", Number(db.prepare("SELECT COUNT(*) n FROM audit_log WHERE action = 'media.upload' AND target_id = ?").get(m.id).n) === 1);

  // delete is blocked while a section uses the file
  const key = "test.media-use";
  db.prepare("INSERT INTO sections (key, draft_json) VALUES (?, ?)").run(key, JSON.stringify({ image: m.url }));
  r = await ed.req(`/api/admin/media/${m.id}`, { method: "DELETE" });
  t("delete blocked while a section uses it -> 409", r.status === 409 && /test\.media-use/.test(r.json.error.message), r.status);
  t("file still there after a blocked delete", fs.existsSync(file));
  db.prepare("DELETE FROM sections WHERE key = ?").run(key);
  r = await ed.req(`/api/admin/media/${m.id}`, { method: "DELETE" });
  t("delete works once unused", r.status === 200, r.status);
  t("file removed from disk", !fs.existsSync(file));
  r = await anon.req(m.url);
  t("deleted file -> 404", r.status === 404, r.status);
  await ed.req(`/api/admin/media/${jid}`, { method: "DELETE" });
  db.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
