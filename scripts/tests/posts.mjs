#!/usr/bin/env node
// Blog posts and case studies tests.
//   node scripts/tests/posts.mjs                                      -> unit checks (schema, inline marks, migration 007), no server
//   ADMIN_DATA_DIR=<dir of the server> BASE=http://localhost:3210 node scripts/tests/posts.mjs
//                                                                      -> also the HTTP checks (runs only when BASE answers)
// HTTP checks create their own test users in that temp DB with random passwords that are never printed.
import crypto from "node:crypto";
import path from "node:path";
import zlib from "node:zlib";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import { openSyncDb } from "./pg-sync.mjs";

register(pathToFileURL(path.resolve("scripts/b1-ts-loader.mjs")).href);
const S = await import("../../src/lib/server/posts-schema.ts");
const { validate } = await import("../../src/lib/validate.ts");

let pass = 0;
let fail = 0;
const t = (n, c, extra = "") => {
  c ? pass++ : fail++;
  console.log(`${c ? "PASS" : "FAIL"}  ${n}${c ? "" : "  " + extra}`);
};

// ---------- unit: migration
const mem = openSyncDb(); // DATABASE_URL: a fresh, migrated test database
t("posts tables exist (migrated)", !!mem.prepare("SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'post_versions'").get() && !!mem.prepare("SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'posts'").get());
const has = (role, perm) => !!mem.prepare("SELECT 1 FROM role_permissions rp JOIN roles r ON r.id = rp.role_id WHERE r.key = ? AND rp.permission = ?").get(role, perm);
t("editor can edit, publish, delete posts", has("editor", "posts.edit") && has("editor", "posts.publish") && has("editor", "posts.delete"));
t("viewer has no posts write permission", !["posts.edit", "posts.publish", "posts.delete"].some((p) => has("viewer", p)));
t("super_admin has all posts permissions", has("super_admin", "posts.edit") && has("super_admin", "posts.publish") && has("super_admin", "posts.delete"));
mem.prepare("INSERT INTO posts (type, slug, draft_json) VALUES ('blog','a','{}')").run();
let dup = false;
try {
  mem.prepare("INSERT INTO posts (type, slug, draft_json) VALUES ('blog','a','{}')").run();
} catch {
  dup = true;
}
t("slug is unique per type", dup);
t("same slug allowed for the other type", (() => { try { mem.prepare("INSERT INTO posts (type, slug, draft_json) VALUES ('case_study','a','{}')").run(); return true; } catch { return false; } })());
mem.prepare("UPDATE posts SET deleted_at = now() WHERE type='blog' AND slug='a'").run();
t("a trashed post frees its slug", (() => { try { mem.prepare("INSERT INTO posts (type, slug, draft_json) VALUES ('blog','a','{}')").run(); return true; } catch { return false; } })());
mem.prepare("DELETE FROM posts").run(); // leave the database clean for the HTTP checks
mem.close();

// ---------- unit: slug and schema
t("slugify makes a clean address", S.slugify("  Hello, World! 5 Tips & Tricks ") === "hello-world-5-tips-and-tricks");
t("slugify of non-Latin title is empty", S.slugify("नमस्ते") === "");
t("slug schema rejects spaces and capitals", !validate(S.slugSchema, "Bad Slug").ok && !validate(S.slugSchema, "-a").ok && validate(S.slugSchema, "good-slug-2").ok);
const good = () => ({ ...S.emptyContent(), title: "T", body: [{ type: "p", text: "Hi **there**" }, { type: "ul", items: ["a", "b"] }, { type: "image", src: "/media/abc.png", alt: "", caption: "" }] });
t("valid post passes", validate(S.postContentSchema, good()).ok);
t("empty title is rejected", !validate(S.postContentSchema, { ...good(), title: "" }).ok);
t("unknown field is rejected", !validate(S.postContentSchema, { ...good(), extra: 1 }).ok);
t("unknown block type is rejected", !validate(S.postContentSchema, { ...good(), body: [{ type: "html", text: "<b>" }] }).ok);
t("javascript: cover is rejected", !validate(S.postContentSchema, { ...good(), cover: "javascript:alert(1)" }).ok);
t("traversal in image block is rejected", !validate(S.postContentSchema, { ...good(), body: [{ type: "image", src: "/a/../../etc/passwd", alt: "", caption: "" }] }).ok);
t("too many tags rejected", !validate(S.postContentSchema, { ...good(), tags: Array.from({ length: 11 }, (_, i) => "t" + i) }).ok);
t("oversized body rejected", !validate(S.postContentSchema, { ...good(), body: Array.from({ length: 60 }, () => ({ type: "p", text: "x".repeat(4900) })) }).ok);

// ---------- unit: inline marks
const il = S.parseInline("a **b** *c* [d](https://x.com/y) [e](javascript:alert(1)) <script>");
t("inline: bold, italic, link", il.some((p) => p.kind === "b" && p.text === "b") && il.some((p) => p.kind === "i" && p.text === "c") && il.some((p) => p.kind === "a" && p.href === "https://x.com/y"));
t("inline: unsafe link becomes plain text", !il.some((p) => p.href?.startsWith("javascript")) && il.some((p) => p.kind === "text" && p.text === "e"));
t("inline: markup stays text", il.some((p) => p.kind === "text" && p.text.includes("<script>")));
t("plainText removes marks", S.plainText("**a** [b](/c)") === "a b");
t("reading time is at least 1 minute", S.readingMinutes([]) === 1);

// ---------- HTTP
const BASE = process.env.BASE || "";
let up = false;
if (BASE) {
  try {
    up = (await fetch(BASE + "/blog", { signal: AbortSignal.timeout(5000) })).status > 0;
  } catch {}
}
if (!up) {
  console.log("\n(HTTP checks skipped: no server at BASE)");
} else {
  const { hashPassword } = await import("../../src/lib/server/core/password.mjs");
  const db = openSyncDb();
  const rnd = () => crypto.randomBytes(12).toString("base64url") + "Aa1";
  async function mkUser(role, tag) {
    const pw = rnd();
    const email = `${tag}-${crypto.randomBytes(3).toString("hex")}@test.local`;
    db.prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)").run(email, tag, await hashPassword(pw), db.prepare("SELECT id FROM roles WHERE key = ?").get(role).id);
    return { email, pw };
  }
  class Client {
    jar = {};
    csrf = "";
    async req(p, { method = "GET", body, headers = {}, raw } = {}) {
      const h = { ...headers };
      if (body !== undefined && !raw) h["content-type"] = "application/json";
      if (method !== "GET") {
        h.origin = BASE;
        if (this.csrf && !("x-csrf-token" in h)) h["x-csrf-token"] = this.csrf;
      }
      const cookie = Object.entries(this.jar).map(([k, v]) => `${k}=${v}`).join("; ");
      if (cookie) h.cookie = cookie;
      const res = await fetch(BASE + p, { method, headers: h, body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined), redirect: "manual" });
      for (const c of res.headers.getSetCookie?.() ?? []) {
        const [kv] = c.split(";");
        const i = kv.indexOf("=");
        this.jar[kv.slice(0, i)] = kv.slice(i + 1);
      }
      const text = await res.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch {}
      return { status: res.status, json, text };
    }
    async login(u) {
      const r = await this.req("/api/admin/auth/login", { method: "POST", body: { email: u.email, password: u.pw } });
      this.csrf = (await this.req("/api/admin/auth/me")).json.data.csrf;
      return r;
    }
  }
  const u32 = (n) => Buffer.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    return Buffer.concat([u32(data.length), body, u32(zlib.crc32(body))]);
  };
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", Buffer.concat([u32(2), u32(2), Buffer.from([8, 2, 0, 0, 0])])),
    chunk("IDAT", Buffer.alloc(8, 1)),
    chunk("IEND", Buffer.alloc(0)),
  ]);

  const ed = new Client();
  const vw = new Client();
  const anon = new Client();
  await ed.login(await mkUser("editor", "ed"));
  await vw.login(await mkUser("viewer", "vw"));

  let r = await anon.req("/api/admin/posts");
  t("anonymous list -> 401", r.status === 401);
  r = await vw.req("/api/admin/posts");
  t("viewer can read the list", r.status === 200);

  // a real uploaded cover image
  const up1 = await fetch(BASE + "/api/admin/media", { method: "POST", headers: { origin: BASE, "x-csrf-token": ed.csrf, cookie: Object.entries(ed.jar).map(([k, v]) => `${k}=${v}`).join("; "), "content-type": "image/png", "x-file-name": "cover.png" }, body: png });
  const cover = `/media/${(await up1.json()).data?.id}.png`;
  t("cover image uploaded through the media API", /^\/media\/[0-9a-f]{16}\.png$/.test(cover), cover);

  for (const [type, kind, listPath, pubBase] of [["blog", "blog", "/blog", "/blog"], ["case_study", "case", "/case-studies", "/case-studies"]]) {
    const tag = crypto.randomBytes(3).toString("hex");
    const title = `Test ${kind} ${tag}`;
    const slug = `test-${kind}-${tag}`;
    const content = (over = {}) => ({
      ...S.emptyContent(),
      title,
      excerpt: "A short summary",
      cover,
      coverAlt: "cover",
      author: "Tester",
      category: "News",
      tags: ["a", "b"],
      clientName: type === "case_study" ? "Acme" : "",
      industry: type === "case_study" ? "Retail" : "",
      results: type === "case_study" ? "Sales up 2x" : "",
      body: [
        { type: "h2", text: "Heading one" },
        { type: "p", text: "Hello **bold** [safe](https://example.com) [bad](javascript:alert(1)) <script>alert(1)</script>" },
        { type: "ul", items: ["one", "two"] },
        { type: "image", src: cover, alt: "pic", caption: "cap" },
      ],
      ...over,
    });
    const ct = (x) => ({ type, slug, content: x });

    r = await vw.req("/api/admin/posts", { method: "POST", body: ct(content()) });
    t(`${kind}: viewer cannot create -> 403`, r.status === 403);
    r = await ed.req("/api/admin/posts", { method: "POST", body: ct(content()), headers: { "x-csrf-token": "bad" } });
    t(`${kind}: bad CSRF -> 403`, r.status === 403);
    r = await ed.req("/api/admin/posts", { method: "POST", body: { ...ct(content()), slug: "Bad Slug" } });
    t(`${kind}: bad slug -> 400`, r.status === 400);
    r = await ed.req("/api/admin/posts", { method: "POST", body: ct(content({ title: "" })) });
    t(`${kind}: empty title -> 400`, r.status === 400);
    r = await ed.req("/api/admin/posts", { method: "POST", body: ct(content({ body: [{ type: "p", text: "x" }].concat(Array.from({ length: 400 }, () => ({ type: "p", text: "y" })))})) });
    t(`${kind}: too many blocks -> 400`, r.status === 400);

    r = await ed.req("/api/admin/posts", { method: "POST", body: ct(content()) });
    const id = r.json?.data?.id;
    t(`${kind}: editor creates a draft`, r.status === 200 && id > 0 && r.json.data.status === "draft", r.text.slice(0, 200));
    r = await ed.req("/api/admin/posts", { method: "POST", body: ct(content()) });
    t(`${kind}: same slug twice -> 409`, r.status === 409);
    r = await ed.req("/api/admin/posts", { method: "POST", body: { type, content: content({ title: `Auto ${tag}`, body: [], excerpt: "" }) } });
    t(`${kind}: empty slug is made from the title`, r.status === 200 && r.json.data.slug === `auto-${tag}`, r.text.slice(0, 200));
    const autoId = r.json?.data?.id;

    t(`${kind}: draft is not public`, (await fetch(BASE + `${pubBase}/${slug}`)).status === 404);
    t(`${kind}: draft is not in the public list`, !(await (await fetch(BASE + listPath)).text()).includes(title));

    r = await vw.req(`/api/admin/posts/${id}/publish`, { method: "POST", body: {} });
    t(`${kind}: viewer cannot publish -> 403`, r.status === 403);
    r = await vw.req(`/api/admin/posts/${id}`, { method: "PUT", body: { slug, content: content() } });
    t(`${kind}: viewer cannot edit -> 403`, r.status === 403);
    r = await vw.req(`/api/admin/posts/${id}`, { method: "DELETE" });
    t(`${kind}: viewer cannot delete -> 403`, r.status === 403);

    r = await ed.req(`/api/admin/posts/${id}`, { method: "PUT", body: { slug, content: content({ title: title + " v2" }) } });
    t(`${kind}: editor edits the draft`, r.status === 200 && r.json.data.draft.title === title + " v2");

    r = await ed.req(`/api/admin/posts/${id}/publish`, { method: "POST", body: { note: "first" } });
    t(`${kind}: editor publishes`, r.status === 200 && r.json.data.status === "published" && r.json.data.published.title === title + " v2", r.text.slice(0, 200));
    let page = await fetch(BASE + `${pubBase}/${slug}`);
    let html = await page.text();
    t(`${kind}: detail page is live with the title`, page.status === 200 && html.includes(title + " v2"));
    t(`${kind}: body shows bold and the safe link`, html.includes("<strong>bold</strong>") && html.includes('href="https://example.com"'));
    t(`${kind}: javascript: link is not an href`, !/href="javascript:/i.test(html));
    t(`${kind}: typed <script> is escaped`, !html.includes("<script>alert(1)</script>") && html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    t(`${kind}: uploaded cover is on the page`, html.includes(cover));
    t(`${kind}: public list shows it`, (await (await fetch(BASE + listPath)).text()).includes(title + " v2"));

    // editing the draft must not change the live page
    await ed.req(`/api/admin/posts/${id}`, { method: "PUT", body: { slug, content: content({ title: title + " v3" }) } });
    html = await (await fetch(BASE + `${pubBase}/${slug}`)).text();
    t(`${kind}: a saved draft does not change the live page`, html.includes(title + " v2") && !html.includes(title + " v3"));
    r = await ed.req(`/api/admin/posts/${id}`);
    t(`${kind}: admin sees live post has newer changes`, r.json.data.hasChanges === true);

    r = await ed.req(`/api/admin/posts/${id}/publish`, { method: "POST", body: {} });
    html = await (await fetch(BASE + `${pubBase}/${slug}`)).text();
    t(`${kind}: second publish updates the page`, html.includes(title + " v3"));
    r = await ed.req(`/api/admin/posts/${id}/versions`);
    const vs = r.json.data;
    t(`${kind}: two versions are kept`, vs.length === 2 && vs[0].versionNo === 2);

    r = await ed.req(`/api/admin/posts/${id}/rollback`, { method: "POST", body: { versionId: vs[1].id } });
    html = await (await fetch(BASE + `${pubBase}/${slug}`)).text();
    t(`${kind}: rollback puts v1 live`, r.status === 200 && html.includes(title + " v2") && !html.includes(title + " v3"));
    r = await ed.req(`/api/admin/posts/${id}/versions`);
    t(`${kind}: rollback adds a third version`, r.json.data.length === 3 && r.json.data[0].kind === "rollback");

    r = await ed.req(`/api/admin/posts/${id}/unpublish`, { method: "POST" });
    t(`${kind}: unpublish takes it off the site`, r.status === 200 && (await fetch(BASE + `${pubBase}/${slug}`)).status === 404);
    r = await ed.req(`/api/admin/posts/${id}`);
    t(`${kind}: unpublished post keeps its draft`, r.json.data.status === "draft" && r.json.data.draft.title === title + " v2");
    await ed.req(`/api/admin/posts/${id}/publish`, { method: "POST", body: {} });
    t(`${kind}: published again`, (await fetch(BASE + `${pubBase}/${slug}`)).status === 200);

    r = await ed.req(`/api/admin/posts?type=${type}&q=${tag}`);
    t(`${kind}: search finds it`, r.json.data.some((p) => p.id === id));
    r = await ed.req(`/api/admin/posts/${autoId}/publish`, { method: "POST", body: {} });
    t(`${kind}: a post with no text cannot be published`, r.status === 409);

    r = await ed.req(`/api/admin/posts/${id}`, { method: "DELETE" });
    t(`${kind}: delete moves it to the trash`, r.status === 200);
    t(`${kind}: trashed post is gone from the site`, (await fetch(BASE + `${pubBase}/${slug}`)).status === 404 && !(await (await fetch(BASE + listPath)).text()).includes(title + " v2"));
    r = await ed.req(`/api/admin/posts?type=${type}&status=trash`);
    t(`${kind}: it is in the trash list`, r.json.data.some((p) => p.id === id));
    r = await ed.req(`/api/admin/posts`, { method: "POST", body: ct(content()) });
    t(`${kind}: its address can be used again`, r.status === 200);
    r = await ed.req(`/api/admin/posts/${id}/restore`, { method: "POST" });
    t(`${kind}: restore while the address is taken -> 409`, r.status === 409);
    const n = db.prepare("SELECT COUNT(*) n FROM audit_log WHERE target_type = 'post' AND target_id = ?").get(String(id)).n;
    t(`${kind}: every change is in the audit log`, n >= 9, n);
  }

  // restore works once the address is free
  const tr = db.prepare("SELECT id, type, slug FROM posts WHERE deleted_at IS NOT NULL LIMIT 1").get();
  db.prepare("UPDATE posts SET slug = slug || '-moved' WHERE deleted_at IS NULL AND type = ? AND slug = ?").run(tr.type, tr.slug);
  r = await ed.req(`/api/admin/posts/${tr.id}/restore`, { method: "POST" });
  t("restore from the trash works when the address is free", r.status === 200 && r.json.data.deleted === false, r.text.slice(0, 160));

  t("/case-details still works", (await fetch(BASE + "/case-details")).status === 200);
  t("unknown post address -> 404", (await fetch(BASE + "/blog/no-such-post-xyz")).status === 404 && (await fetch(BASE + "/case-studies/no-such-post-xyz")).status === 404);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
