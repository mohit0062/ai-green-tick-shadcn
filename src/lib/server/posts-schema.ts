/**
 * Shapes, validation and the safe text rules for blog posts and case studies.
 * Pure code (no server-only, no DB) so the admin screen, the public pages and the unit tests share it.
 *
 * The body is a list of blocks, never HTML. Inside a paragraph, list item or quote only three marks exist:
 * **bold**, *italic* and [text](address). Pages draw them as React elements, so nothing the owner types can become markup.
 */
import { isSafeImage, isSafeLink, v, type FieldError, type Result, type Schema } from "@/lib/validate";

export const POST_TYPES = ["blog", "case_study"] as const;
export type PostType = (typeof POST_TYPES)[number];

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "image"; src: string; alt: string; caption: string };

export type PostContent = {
  title: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  author: string;
  category: string;
  tags: string[];
  body: Block[];
  clientName: string;
  industry: string;
  results: string;
  seoTitle: string;
  seoDescription: string;
};

export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const MAX_BODY_BYTES = 200 * 1024;

export const emptyContent = (): PostContent => ({
  title: "", excerpt: "", cover: "", coverAlt: "", author: "", category: "", tags: [], body: [],
  clientName: "", industry: "", results: "", seoTitle: "", seoDescription: "",
});

/** Lower-case ASCII address from a title. Returns "" when the title has no Latin letters or digits. */
export function slugify(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

const fail = (path: string, message: string): Result<never> => ({ ok: false, errors: [{ path, message }] });

const blockSchema: Schema<Block> = (input, path) => {
  if (typeof input !== "object" || input === null || Array.isArray(input)) return fail(path, "Must be an object.");
  const t = (input as { type?: unknown }).type;
  const one = <T,>(s: Schema<T>) => s(input, path) as Result<T>;
  if (t === "h2" || t === "h3" || t === "p" || t === "quote") {
    const max = t === "p" ? 5000 : t === "quote" ? 1000 : 200;
    const r = one(v.object({ type: v.oneOf([t] as const), text: v.string({ min: 1, max }) }));
    return r.ok ? { ok: true, value: { type: t, text: r.value.text } } : r;
  }
  if (t === "ul" || t === "ol") {
    const r = one(v.object({ type: v.oneOf([t] as const), items: v.array(v.string({ min: 1, max: 500 }), { min: 1, max: 50 }) }));
    return r.ok ? { ok: true, value: { type: t, items: r.value.items } } : r;
  }
  if (t === "image") {
    const r = one(
      v.object({
        type: v.oneOf(["image"] as const),
        src: v.string({ min: 1, max: 500 }),
        alt: v.string({ max: 200 }),
        caption: v.string({ max: 200 }),
      }),
    );
    if (!r.ok) return r;
    if (!isSafeImage(r.value.src)) return fail(`${path}.src`, "Not a valid picture address.");
    return { ok: true, value: { type: "image", src: r.value.src, alt: r.value.alt, caption: r.value.caption } };
  }
  return fail(`${path}.type`, "Unknown block type.");
};

const imagePath = (s: string, path: string): Result<string> => (isSafeImage(s) ? { ok: true, value: s } : fail(path, "Not a valid picture address."));

const contentObject = v.object({
  title: v.string({ min: 1, max: 160 }),
  excerpt: v.string({ max: 400 }),
  cover: v.string({ max: 500 }),
  coverAlt: v.string({ max: 200 }),
  author: v.string({ max: 100 }),
  category: v.string({ max: 60 }),
  tags: v.array(v.string({ min: 1, max: 40 }), { max: 10 }),
  body: v.array(blockSchema, { max: 300 }),
  clientName: v.string({ max: 120 }),
  industry: v.string({ max: 80 }),
  results: v.string({ max: 300 }),
  seoTitle: v.string({ max: 70 }),
  seoDescription: v.string({ max: 200 }),
});

/** Checks a whole post (all fields required, so the stored JSON always has the same shape). */
export const postContentSchema: Schema<PostContent> = (input, path) => {
  const r = contentObject(input, path);
  if (!r.ok) return r;
  const c = r.value as PostContent;
  const errors: FieldError[] = [];
  const cov = imagePath(c.cover, "cover");
  if (!cov.ok) errors.push(...cov.errors);
  if (Buffer.byteLength(JSON.stringify(c.body)) > MAX_BODY_BYTES) errors.push({ path: "body", message: "The text is too long." });
  return errors.length ? { ok: false, errors } : { ok: true, value: c };
};

export const slugSchema: Schema<string> = (input, path) => {
  const r = v.string({ min: 1, max: 80 })(input, path);
  if (!r.ok) return r;
  return SLUG_RE.test(r.value) ? r : fail(path, "Use only small letters, numbers and dashes (for example my-first-post).");
};

// ---------- inline marks

export type Inline = { kind: "text" | "b" | "i" | "a"; text: string; href?: string };

/** Splits a line into text, bold, italic and link pieces. A link with an unsafe address stays plain text. */
export function parseInline(src: string): Inline[] {
  const out: Inline[] = [];
  const re = /\[([^\]\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*\n]{1,500})\*\*|\*([^*\n]{1,500})\*/g;
  let last = 0;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    if (m.index > last) out.push({ kind: "text", text: src.slice(last, m.index) });
    if (m[1] !== undefined) {
      if (isSafeLink(m[2]) && m[2] !== "") out.push({ kind: "a", text: m[1], href: m[2] });
      else out.push({ kind: "text", text: m[1] });
    } else if (m[3] !== undefined) out.push({ kind: "b", text: m[3] });
    else out.push({ kind: "i", text: m[4] });
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push({ kind: "text", text: src.slice(last) });
  return out;
}

/** Plain text of a line with the marks removed (for descriptions and search). */
export const plainText = (src: string): string => parseInline(src).map((p) => p.text).join("");

/** Reading time in whole minutes at 200 words a minute, at least 1. */
export function readingMinutes(body: Block[]): number {
  const words = body
    .map((b) => (b.type === "ul" || b.type === "ol" ? b.items.join(" ") : b.type === "image" ? "" : b.text))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
