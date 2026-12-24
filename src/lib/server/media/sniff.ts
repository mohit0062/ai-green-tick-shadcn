/**
 * Image type and size from the file bytes alone. No image library is installed, so this reads the headers by hand.
 * Only PNG, JPEG, WebP and GIF pass (never SVG). The file must be well formed from start to end: bytes after the end marker
 * are rejected, which stops a picture with a script or archive glued on (a "polyglot").
 * shortcut: dimensions come from the first frame header; animated or multi-frame files are not checked per frame. Metadata (EXIF/GPS) is removed afterwards by strip.ts.
 */

export const MAX_SIDE = 8000;
export const MAX_PIXELS = 40_000_000;

export type Sniffed = { ext: "png" | "jpg" | "webp" | "gif"; mime: string; width: number; height: number };
export type SniffResult = { ok: true; value: Sniffed } | { ok: false; reason: string };

const MIME = { png: "image/png", jpg: "image/jpeg", webp: "image/webp", gif: "image/gif" } as const;
const bad = (reason: string): SniffResult => ({ ok: false, reason });
const ascii = (b: Uint8Array, at: number, n: number) => String.fromCharCode(...b.subarray(at, at + n));
const u32be = (b: Uint8Array, at: number) => ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0;
const u16be = (b: Uint8Array, at: number) => (b[at] << 8) | b[at + 1];
const u16le = (b: Uint8Array, at: number) => b[at] | (b[at + 1] << 8);
const u24le = (b: Uint8Array, at: number) => b[at] | (b[at + 1] << 8) | (b[at + 2] << 16);
const u32le = (b: Uint8Array, at: number) => (b[at] | (b[at + 1] << 8) | (b[at + 2] << 16) | (b[at + 3] << 24)) >>> 0;

function png(b: Uint8Array): SniffResult {
  if (b.length < 33 || ascii(b, 12, 4) !== "IHDR" || u32be(b, 8) !== 13) return bad("The PNG header is damaged.");
  const width = u32be(b, 16);
  const height = u32be(b, 20);
  let p = 8;
  let sawIdat = false;
  for (;;) {
    if (p + 12 > b.length) return bad("The PNG is cut off.");
    const len = u32be(b, p);
    const type = ascii(b, p + 4, 4);
    if (len > b.length) return bad("The PNG is damaged.");
    const next = p + 12 + len;
    if (next > b.length) return bad("The PNG is cut off.");
    if (type === "IDAT") sawIdat = true;
    if (type === "IEND") {
      if (!sawIdat) return bad("The PNG has no image data.");
      if (next !== b.length) return bad("The file has extra data after the image.");
      return { ok: true, value: { ext: "png", mime: MIME.png, width, height } };
    }
    p = next;
  }
}

function jpeg(b: Uint8Array): SniffResult {
  if (b.length < 4 || b[b.length - 2] !== 0xff || b[b.length - 1] !== 0xd9) return bad("The JPEG does not end correctly.");
  let p = 2;
  while (p + 4 <= b.length) {
    if (b[p] !== 0xff) return bad("The JPEG is damaged.");
    const m = b[p + 1];
    if (m === 0xff) {
      p++;
      continue;
    }
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) {
      p += 2;
      continue;
    }
    if (m === 0xd9) return bad("The JPEG has no image data.");
    const len = u16be(b, p + 2);
    if (len < 2 || p + 2 + len > b.length) return bad("The JPEG is damaged.");
    const sof = m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc;
    if (sof) {
      if (len < 8) return bad("The JPEG header is damaged.");
      return { ok: true, value: { ext: "jpg", mime: MIME.jpg, height: u16be(b, p + 5), width: u16be(b, p + 7) } };
    }
    if (m === 0xda) return bad("The JPEG has no size header.");
    p += 2 + len;
  }
  return bad("The JPEG has no size header.");
}

function webp(b: Uint8Array): SniffResult {
  if (b.length < 30 || u32le(b, 4) + 8 !== b.length) return bad("The WebP size is wrong or has extra data.");
  const type = ascii(b, 12, 4);
  if (type === "VP8X") return { ok: true, value: { ext: "webp", mime: MIME.webp, width: u24le(b, 24) + 1, height: u24le(b, 27) + 1 } };
  if (type === "VP8L") {
    if (b[20] !== 0x2f) return bad("The WebP header is damaged.");
    const w = 1 + (b[21] | ((b[22] & 0x3f) << 8));
    const h = 1 + (((b[22] & 0xc0) >> 6) | (b[23] << 2) | ((b[24] & 0x0f) << 10));
    return { ok: true, value: { ext: "webp", mime: MIME.webp, width: w, height: h } };
  }
  if (type === "VP8 ") {
    if (b[23] !== 0x9d || b[24] !== 0x01 || b[25] !== 0x2a) return bad("The WebP header is damaged.");
    return { ok: true, value: { ext: "webp", mime: MIME.webp, width: u16le(b, 26) & 0x3fff, height: u16le(b, 28) & 0x3fff } };
  }
  return bad("This WebP kind is not supported.");
}

function gif(b: Uint8Array): SniffResult {
  if (b.length < 14 || b[b.length - 1] !== 0x3b) return bad("The GIF does not end correctly.");
  return { ok: true, value: { ext: "gif", mime: MIME.gif, width: u16le(b, 6), height: u16le(b, 8) } };
}

/** Text that has no place inside a picture. A cheap second net for scripts hidden in comment or metadata blocks. */
const SCRIPTY = /<\s*(script|svg|html|iframe|\?php)|javascript:/i;

export function sniffImage(b: Uint8Array): SniffResult {
  let r: SniffResult;
  if (b.length >= 8 && b[0] === 0x89 && ascii(b, 1, 3) === "PNG" && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) r = png(b);
  else if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) r = jpeg(b);
  else if (b.length >= 12 && ascii(b, 0, 4) === "RIFF" && ascii(b, 8, 4) === "WEBP") r = webp(b);
  else if (b.length >= 6 && (ascii(b, 0, 6) === "GIF87a" || ascii(b, 0, 6) === "GIF89a")) r = gif(b);
  else return bad("Only PNG, JPEG, WebP and GIF images are allowed.");
  if (!r.ok) return r;
  const { width, height } = r.value;
  if (width < 1 || height < 1) return bad("The image has no size.");
  if (width > MAX_SIDE || height > MAX_SIDE) return bad(`The image is too big. Each side must be ${MAX_SIDE} px or less.`);
  if (width * height > MAX_PIXELS) return bad("The image has too many pixels (limit 40 million).");
  if (SCRIPTY.test(Buffer.from(b.buffer, b.byteOffset, b.byteLength).toString("latin1"))) return bad("The file contains script text and was refused.");
  return r;
}
