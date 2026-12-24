import "server-only";
import { badRequest, tooLarge } from "../errors";
import { MAX_UPLOAD_BYTES } from "./store";
import { sniffImage, type Sniffed } from "./sniff";

/**
 * Reads the request body as raw bytes and stops at the cap, even with no content-length header.
 * The upload is the raw file (not multipart), so there is nothing to parse and nothing to buffer twice.
 */
export async function readCapped(req: Request, max = MAX_UPLOAD_BYTES): Promise<Uint8Array> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > max) throw tooLarge("The image is larger than 5 MB.");
  if (!req.body) throw badRequest("No file was sent.");
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel().catch(() => {});
      throw tooLarge("The image is larger than 5 MB.");
    }
    chunks.push(value);
  }
  if (total === 0) throw badRequest("The file is empty.");
  return Buffer.concat(chunks);
}

/** Bytes -> checked image info. The file name and the Content-Type header are never used to decide the type. */
export function checkImage(bytes: Uint8Array): Sniffed {
  const r = sniffImage(bytes);
  if (!r.ok) throw badRequest(r.reason);
  return r.value;
}
