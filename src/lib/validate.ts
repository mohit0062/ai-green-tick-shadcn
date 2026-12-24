/**
 * Small hand-written schema validator. Used for every API input and for section content.
 * No dependencies. Usage:
 *   const schema = v.object({ email: v.string({ max: 200 }), n: v.optional(v.int({ min: 1 })) });
 *   const r = validate(schema, input);  // { ok: true, value } | { ok: false, errors: [{ path, message }] }
 */
export type FieldError = { path: string; message: string };
export type Result<T> = { ok: true; value: T } | { ok: false; errors: FieldError[] };
export type Schema<T> = (input: unknown, path: string) => Result<T>;

const ok = <T,>(value: T): Result<T> => ({ ok: true, value });
const fail = (path: string, message: string): Result<never> => ({ ok: false, errors: [{ path, message }] });

export const v = {
  string(opts: { min?: number; max?: number; pattern?: RegExp; trim?: boolean } = {}): Schema<string> {
    const max = opts.max ?? 1000;
    return (input, path) => {
      if (typeof input !== "string") return fail(path, "Must be text.");
      const s = opts.trim === false ? input : input.trim();
      if (s.includes("\u0000")) return fail(path, "Contains invalid characters.");
      if (s.length < (opts.min ?? 0)) return fail(path, opts.min === 1 ? "Required." : `At least ${opts.min} characters.`);
      if (s.length > max) return fail(path, `At most ${max} characters.`);
      if (opts.pattern && !opts.pattern.test(s)) return fail(path, "Invalid format.");
      return ok(s);
    };
  },
  int(opts: { min?: number; max?: number } = {}): Schema<number> {
    return (input, path) => {
      if (typeof input !== "number" || !Number.isInteger(input)) return fail(path, "Must be a whole number.");
      if (opts.min !== undefined && input < opts.min) return fail(path, `At least ${opts.min}.`);
      if (opts.max !== undefined && input > opts.max) return fail(path, `At most ${opts.max}.`);
      return ok(input);
    };
  },
  boolean(): Schema<boolean> {
    return (input, path) => (typeof input === "boolean" ? ok(input) : fail(path, "Must be true or false."));
  },
  oneOf<T extends string>(values: readonly T[]): Schema<T> {
    return (input, path) =>
      typeof input === "string" && (values as readonly string[]).includes(input)
        ? ok(input as T)
        : fail(path, `Must be one of: ${values.join(", ")}.`);
  },
  array<T>(item: Schema<T>, opts: { max?: number; min?: number } = {}): Schema<T[]> {
    const max = opts.max ?? 200;
    return (input, path) => {
      if (!Array.isArray(input)) return fail(path, "Must be a list.");
      if (input.length > max) return fail(path, `At most ${max} items.`);
      if (input.length < (opts.min ?? 0)) return fail(path, `At least ${opts.min} items.`);
      const out: T[] = [];
      const errors: FieldError[] = [];
      input.forEach((x, i) => {
        const r = item(x, `${path}[${i}]`);
        if (r.ok) out.push(r.value);
        else errors.push(...r.errors);
      });
      return errors.length ? { ok: false, errors } : ok(out);
    };
  },
  /** Unknown keys are rejected (strict) so typos and mass-assignment never pass silently. */
  object<S extends Record<string, Schema<unknown>>>(
    shape: S,
  ): Schema<{ [K in keyof S]: S[K] extends Schema<infer T> ? T : never }> {
    return (input, path) => {
      if (typeof input !== "object" || input === null || Array.isArray(input)) return fail(path, "Must be an object.");
      const errors: FieldError[] = [];
      const out: Record<string, unknown> = {};
      for (const k of Object.keys(input)) {
        if (!(k in shape)) errors.push({ path: path ? `${path}.${k}` : k, message: "Unknown field." });
      }
      for (const k of Object.keys(shape)) {
        const p = path ? `${path}.${k}` : k;
        const val = (input as Record<string, unknown>)[k];
        const r = shape[k](val, p);
        if (r.ok) {
          if (r.value !== undefined) out[k] = r.value;
        } else errors.push(...r.errors);
      }
      return errors.length ? { ok: false, errors } : ok(out as never);
    };
  },
  optional<T>(inner: Schema<T>): Schema<T | undefined> {
    return (input, path) => (input === undefined || input === null ? ok(undefined) : inner(input, path));
  },
  /** Any JSON value, bounded in size and depth. Content is then checked against its section schema. */
  json(opts: { maxBytes?: number; maxDepth?: number } = {}): Schema<unknown> {
    const maxBytes = opts.maxBytes ?? 256 * 1024;
    const maxDepth = opts.maxDepth ?? 8;
    return (input, path) => {
      const depth = (x: unknown, d: number): boolean => {
        if (d > maxDepth) return false;
        if (Array.isArray(x)) return x.every((y) => depth(y, d + 1));
        if (x && typeof x === "object") return Object.values(x).every((y) => depth(y, d + 1));
        return true;
      };
      let size: number;
      try {
        size = Buffer.byteLength(JSON.stringify(input) ?? "");
      } catch {
        return fail(path, "Not valid JSON.");
      }
      if (size > maxBytes) return fail(path, `Too large (max ${Math.round(maxBytes / 1024)} KB).`);
      if (!depth(input, 0)) return fail(path, "Nested too deeply.");
      return ok(input);
    };
  },
};

export function validate<T>(schema: Schema<T>, input: unknown): Result<T> {
  return schema(input, "");
}

/** Link allow-list: https, http, mailto, tel, /relative and #anchor. Everything else (javascript:, data:, //host) is rejected. */
export function isSafeLink(s: string): boolean {
  if (s === "") return true;
  if (/[\u0000-\u001f\u007f\s]/.test(s)) return false;
  if (s.startsWith("//")) return false;
  if (s.startsWith("/") || s.startsWith("#")) return true;
  try {
    const u = new URL(s);
    return ["https:", "http:", "mailto:", "tel:"].includes(u.protocol);
  } catch {
    return false;
  }
}

/** Image fields hold a plain public path ("/assets/..", "/uploads/..") or an https URL. */
export function isSafeImage(s: string): boolean {
  if (s === "") return true;
  if (/[\u0000-\u001f\u007f\s]/.test(s) || s.startsWith("//") || s.includes("..")) return false;
  if (s.startsWith("/")) return true;
  try {
    return new URL(s).protocol === "https:";
  } catch {
    return false;
  }
}
