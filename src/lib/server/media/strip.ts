/**
 * Removes hidden metadata (camera, GPS location, text notes) from an image that already passed sniffImage.
 * No library: the files are cut at their block boundaries and the pixel data is copied untouched.
 *  JPEG: drops APP1 (Exif and XMP), APP13 (Photoshop/IPTC) and COM segments. Keeps APP0, APP2 (colour profile), APP14.
 *  PNG:  drops eXIf, tEXt, zTXt, iTXt and tIME chunks.
 *  WebP: drops EXIF and XMP chunks and clears their flags in VP8X. Keeps the colour profile.
 *  GIF:  returned as is. shortcut: GIF has no Exif; comment blocks are not removed. Upgrade if GIF notes matter.
 * A file this cannot walk is returned unchanged (the caller has already checked it is well formed).
 */

const ascii = (b: Uint8Array, at: number, n: number) => String.fromCharCode(...b.subarray(at, at + n));
const u32be = (b: Uint8Array, at: number) => ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0;
const u32le = (b: Uint8Array, at: number) => (b[at] | (b[at + 1] << 8) | (b[at + 2] << 16) | (b[at + 3] << 24)) >>> 0;

function stripJpeg(b: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [b.subarray(0, 2)];
  let p = 2;
  while (p + 4 <= b.length) {
    if (b[p] !== 0xff) return b;
    const m = b[p + 1];
    if (m === 0xff) {
      out.push(b.subarray(p, p + 1));
      p++;
      continue;
    }
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) {
      out.push(b.subarray(p, p + 2));
      p += 2;
      continue;
    }
    if (m === 0xda) {
      // Start of scan: the rest is image data up to the end marker. Copy it all.
      out.push(b.subarray(p));
      return Buffer.concat(out);
    }
    const len = (b[p + 2] << 8) | b[p + 3];
    if (len < 2 || p + 2 + len > b.length) return b;
    if (m !== 0xe1 && m !== 0xed && m !== 0xfe) out.push(b.subarray(p, p + 2 + len));
    p += 2 + len;
  }
  return b;
}

const PNG_DROP = new Set(["eXIf", "tEXt", "zTXt", "iTXt", "tIME"]);

function stripPng(b: Uint8Array): Uint8Array {
  const out: Uint8Array[] = [b.subarray(0, 8)];
  let p = 8;
  while (p + 12 <= b.length) {
    const next = p + 12 + u32be(b, p);
    if (next > b.length) return b;
    if (!PNG_DROP.has(ascii(b, p + 4, 4))) out.push(b.subarray(p, next));
    p = next;
  }
  return p === b.length ? Buffer.concat(out) : b;
}

function stripWebp(b: Uint8Array): Uint8Array {
  if (ascii(b, 12, 4) !== "VP8X") return b; // simple WebP files cannot carry metadata
  const out: Uint8Array[] = [b.subarray(0, 12)];
  let p = 12;
  while (p + 8 <= b.length) {
    const type = ascii(b, p, 4);
    const size = u32le(b, p + 4);
    const next = p + 8 + size + (size & 1);
    if (next > b.length + 1) return b;
    const chunk = Buffer.from(b.subarray(p, Math.min(next, b.length)));
    if (type === "VP8X") chunk[8] &= ~0x0c; // flags byte: clear XMP (0x04) and EXIF (0x08)
    if (type !== "EXIF" && type !== "XMP ") out.push(chunk);
    p = next;
  }
  const res = Buffer.concat(out);
  res.writeUInt32LE(res.length - 8, 4);
  return res;
}

export function stripMetadata(b: Uint8Array): Uint8Array {
  if (b[0] === 0xff && b[1] === 0xd8) return stripJpeg(b);
  if (b[0] === 0x89 && ascii(b, 1, 3) === "PNG") return stripPng(b);
  if (ascii(b, 0, 4) === "RIFF" && ascii(b, 8, 4) === "WEBP") return stripWebp(b);
  return b;
}
