// Plain JS on purpose: the server code, scripts/restore-file.mjs and scripts/tests/d.mjs share this file.
// No child process, no shell, no network. Everything here is file reads/writes inside one root folder.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const MAX_BYTES = 200 * 1024;
const EXTS = new Set([".tsx", ".ts", ".css", ".json"]);

/** Error that is safe to show to the caller. `status` is the HTTP status the server maps it to. */
export class CodeError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "CodeError";
    this.status = status;
  }
}
const bad = (m) => new CodeError(400, m);
const denied = () => new CodeError(403, "This file is not available in the editor.");

export const sha256 = (x) => crypto.createHash("sha256").update(x).digest("hex");

/**
 * Is the editor switched on for this request? All of these must hold:
 * ADMIN_CODE_EDITOR=1, NODE_ENV=development (`next dev`), VERCEL unset, and the Host header is localhost or 127.0.0.1.
 * `hostHeader` must be the raw Host header (never x-forwarded-host).
 */
export function editorState(env, hostHeader) {
  if (env.ADMIN_CODE_EDITOR !== "1") return { on: false, reason: "The code editor is off. Set ADMIN_CODE_EDITOR=1 on your own computer to use it." };
  if (env.NODE_ENV !== "development") return { on: false, reason: "The code editor only works under `next dev`." };
  if (env.VERCEL) return { on: false, reason: "The code editor is never available on a deployed site." };
  const host = String(hostHeader ?? "").toLowerCase();
  const m = /^(localhost|127\.0\.0\.1)(:\d{1,5})?$/.exec(host);
  if (!m) return { on: false, reason: "The code editor only answers on localhost or 127.0.0.1." };
  return { on: true, reason: "" };
}

const DENY_PREFIX = [
  "data/",
  "backups/",
  "db/",
  "scripts/",
  "src/lib/server/",
  "src/lib/admin/",
  "src/app/admin/",
  "src/app/api/",
  "src/components/admin/",
  "src/cms/",
];
const DENY_BASENAME = /^(next\.config\..*|package.*\.json|tsconfig.*\.json|proxy\.[a-z]+|middleware\.[a-z]+)$/;

/** Deny list. Compared in lower case, because macOS and Windows disks ignore case. Deny wins over allow. */
export function isDenied(rel) {
  const low = rel.toLowerCase();
  const segs = low.split("/");
  if (segs.some((s) => s.startsWith(".env") || s.startsWith(".git") || s === "node_modules" || s.startsWith(".next"))) return true;
  if (DENY_BASENAME.test(segs[segs.length - 1])) return true;
  const withSlash = low.endsWith("/") ? low : low + "/";
  return DENY_PREFIX.some((p) => low.startsWith(p) || withSlash === p);
}

/** Allow list (exact case): src/components/**, src/content/**, and src/app/**\/page.tsx. Extension is checked separately. */
function isAllowed(rel) {
  return rel.startsWith("src/components/") || rel.startsWith("src/content/") || /^src\/app\/(?:.+\/)?page\.tsx$/.test(rel);
}

/** Checks a client path string. Returns it unchanged when it is a plain, allowed, relative path. */
export function checkRel(input) {
  if (typeof input !== "string" || input.length === 0 || input.length > 300) throw bad("The file path is not valid.");
  if (input.startsWith("/") || input.startsWith("\\") || /^[A-Za-z]:/.test(input)) throw bad("Use a path inside the project, without a leading slash.");
  const segs = input.split("/");
  // Plain ASCII only: no null bytes, backslashes, spaces, unicode look-alikes or control characters.
  if (segs.some((s) => s === "" || s === "." || s === ".." || !/^[A-Za-z0-9._\-[\]()@]+$/.test(s))) throw bad("The file path is not valid.");
  if (!EXTS.has(path.extname(input).toLowerCase())) throw denied();
  if (isDenied(input) || !isAllowed(input)) throw denied();
  return input;
}

/** The project root, as a real path (so a symlinked parent such as /tmp cannot confuse the prefix check). */
export function realRoot(root) {
  return fs.realpathSync.native(path.resolve(root));
}

/**
 * Resolves a client path to a real file inside `root`. Order: shape + lists, then every component with lstat (no symlink),
 * then realpath + root-prefix check, then the real path must equal the asked path (catches case tricks).
 * Existing regular files only (no create). Hard-linked files are refused.
 */
export function resolveGuarded(root, relInput) {
  const rootReal = realRoot(root);
  const rel = checkRel(relInput);
  let cur = rootReal;
  const segs = rel.split("/");
  for (let i = 0; i < segs.length; i++) {
    cur = path.join(cur, segs[i]);
    let st;
    try {
      st = fs.lstatSync(cur);
    } catch {
      throw new CodeError(404, "File not found.");
    }
    if (st.isSymbolicLink()) throw denied();
    const last = i === segs.length - 1;
    if (last ? !st.isFile() : !st.isDirectory()) throw denied();
    if (last && (st.nlink > 1 || st.size > MAX_BYTES)) throw last && st.size > MAX_BYTES ? new CodeError(413, "The file is larger than 200 KB.") : denied();
  }
  const real = fs.realpathSync.native(cur);
  if (!real.startsWith(rootReal + path.sep)) throw denied();
  const relReal = path.relative(rootReal, real).split(path.sep).join("/");
  if (relReal !== rel) throw denied();
  return { rel, abs: cur, rootReal };
}

/** Strict UTF-8 text: invalid bytes and null bytes are refused. A BOM is kept. */
export function decodeText(buf) {
  if (buf.length > MAX_BYTES) throw new CodeError(413, "The file is larger than 200 KB.");
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(buf);
  } catch {
    throw new CodeError(422, "The file is not valid UTF-8 text.");
  }
  if (text.includes("\u0000")) throw new CodeError(422, "The file contains a null byte.");
  return text;
}

export function readGuarded(root, relInput) {
  const { rel, abs } = resolveGuarded(root, relInput);
  let fd;
  try {
    // O_NOFOLLOW: if the last component became a symlink after the check, the open fails.
    fd = fs.openSync(abs, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
    const st = fs.fstatSync(fd);
    if (!st.isFile() || st.size > MAX_BYTES) throw new CodeError(413, "The file is larger than 200 KB.");
    const buf = Buffer.alloc(st.size);
    fs.readSync(fd, buf, 0, st.size, 0);
    const text = decodeText(buf);
    return { rel, text, sha256: sha256(buf), size: st.size };
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

/** Checks `text` can be written: size, UTF-8 (JS strings cannot hold invalid bytes), no null byte. */
export function checkNewText(text) {
  if (typeof text !== "string") throw bad("The text is not valid.");
  if (text.includes("\u0000")) throw new CodeError(422, "The text contains a null byte.");
  if (Buffer.byteLength(text, "utf8") > MAX_BYTES) throw new CodeError(413, "The text is larger than 200 KB.");
  // A lone surrogate would not survive UTF-8 encoding.
  if (/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(text)) throw new CodeError(422, "The text is not valid UTF-8.");
}

/** Atomic replace: temp file in the same folder, fsync, re-check the target, rename. Returns the new hash. */
export function writeAtomic(root, relInput, text) {
  checkNewText(text);
  const { abs } = resolveGuarded(root, relInput);
  const mode = fs.statSync(abs).mode & 0o777;
  const tmp = path.join(path.dirname(abs), `.${path.basename(abs)}.${crypto.randomBytes(6).toString("hex")}.tmp`);
  const data = Buffer.from(text, "utf8");
  const fd = fs.openSync(tmp, "wx", mode);
  try {
    fs.writeSync(fd, data, 0, data.length, 0);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  try {
    resolveGuarded(root, relInput); // last check right before the swap
    fs.renameSync(tmp, abs);
  } catch (e) {
    fs.rmSync(tmp, { force: true });
    throw e;
  }
  return sha256(data);
}

/** Files the editor may open. Symlinks and denied folders are skipped. Capped. */
export function listFiles(root, cap = 3000) {
  const rootReal = realRoot(root);
  const out = [];
  const walk = (rel) => {
    if (out.length >= cap) return;
    let entries;
    try {
      entries = fs.readdirSync(path.join(rootReal, rel), { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (e.isSymbolicLink()) continue;
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) {
        if (!isDenied(r)) walk(r);
      } else if (e.isFile()) {
        try {
          checkRel(r);
          out.push(r);
        } catch {}
      }
    }
  };
  for (const top of ["src/components", "src/content", "src/app"]) walk(top);
  return out.sort();
}

let tsMod;
async function loadTs() {
  if (!tsMod) {
    // Dynamic import so the bundler does not pull the 9 MB compiler into the server build. `typescript` is a devDependency.
    const m = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ "typescript");
    tsMod = m.default ?? m;
  }
  return tsMod;
}

function cssProblems(text) {
  let depth = 0;
  let i = 0;
  let line = 1;
  while (i < text.length) {
    const c = text[i];
    if (c === "\n") line++;
    if (c === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      if (end < 0) return [{ line, col: 1, message: "Comment is not closed." }];
      line += (text.slice(i, end).match(/\n/g) ?? []).length;
      i = end + 2;
      continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < text.length && text[j] !== c && text[j] !== "\n") j += text[j] === "\\" ? 2 : 1;
      if (text[j] !== c) return [{ line, col: 1, message: "String is not closed." }];
      i = j + 1;
      continue;
    }
    if (c === "{") depth++;
    if (c === "}" && --depth < 0) return [{ line, col: 1, message: "Unexpected }." }];
    i++;
  }
  return depth ? [{ line, col: 1, message: "A { is not closed." }] : [];
}

/**
 * Syntax check only, in this process. TS/TSX: TypeScript transpileModule diagnostics. JSON: JSON.parse. CSS: bracket balance.
 * @returns {Promise<{ ok: boolean, errors: { line: number, col: number, message: string }[] }>}
 */
export async function syntaxCheck(rel, text) {
  const ext = path.extname(rel).toLowerCase();
  if (ext === ".json") {
    try {
      JSON.parse(text);
      return { ok: true, errors: [] };
    } catch (e) {
      return { ok: false, errors: [{ line: 1, col: 1, message: e instanceof Error ? e.message : "Invalid JSON." }] };
    }
  }
  if (ext === ".css") {
    const errors = cssProblems(text);
    return { ok: !errors.length, errors };
  }
  const ts = await loadTs();
  const r = ts.transpileModule(text, {
    fileName: rel,
    reportDiagnostics: true,
    compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, isolatedModules: true },
  });
  const errors = (r.diagnostics ?? []).slice(0, 20).map((d) => {
    const pos = d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start) : { line: 0, character: 0 };
    return { line: pos.line + 1, col: pos.character + 1, message: ts.flattenDiagnosticMessageText(d.messageText, "\n") };
  });
  return { ok: !errors.length, errors };
}

/** Line diff (context 3). Trims the common start/end, then LCS on the middle; a very large middle is shown as one replaced block. */
export function unifiedDiff(a, b, context = 3, maxLines = 2000) {
  if (a === b) return "";
  const A = a.split("\n");
  const B = b.split("\n");
  let s = 0;
  while (s < A.length && s < B.length && A[s] === B[s]) s++;
  let e = 0;
  while (e < A.length - s && e < B.length - s && A[A.length - 1 - e] === B[B.length - 1 - e]) e++;
  const MA = A.slice(s, A.length - e);
  const MB = B.slice(s, B.length - e);
  const ops = [];
  for (let i = 0; i < s; i++) ops.push([" ", A[i]]);
  if (MA.length * MB.length > 4_000_000) {
    MA.forEach((x) => ops.push(["-", x]));
    MB.forEach((x) => ops.push(["+", x]));
  } else {
    const n = MA.length;
    const m = MB.length;
    const L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = MA[i] === MB[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (MA[i] === MB[j]) {
        ops.push([" ", MA[i]]);
        i++;
        j++;
      } else if (L[i + 1][j] >= L[i][j + 1]) ops.push(["-", MA[i++]]);
      else ops.push(["+", MB[j++]]);
    }
    while (i < n) ops.push(["-", MA[i++]]);
    while (j < m) ops.push(["+", MB[j++]]);
  }
  for (let i = A.length - e; i < A.length; i++) ops.push([" ", A[i]]);
  const keep = new Uint8Array(ops.length);
  ops.forEach(([t], i) => {
    if (t !== " ") for (let k = Math.max(0, i - context); k <= Math.min(ops.length - 1, i + context); k++) keep[k] = 1;
  });
  const lines = [];
  let skipped = false;
  ops.forEach(([t, text], i) => {
    if (keep[i]) {
      if (skipped && lines.length) lines.push("@@ ...");
      skipped = false;
      lines.push(t + text);
    } else skipped = true;
  });
  return lines.length > maxLines ? lines.slice(0, maxLines).join("\n") + "\n... (diff cut)" : lines.join("\n");
}
