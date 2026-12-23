/**
 * Section field schema. A section declares `fields`; the generic admin editor renders them,
 * the server validates saves against them, and reads fall back to defaults per field.
 * Client-safe: no server imports here.
 */
import { isSafeImage, isSafeLink, v, type Schema } from "@/lib/validate";

export type FieldDef =
  | { name: string; type: "text"; label: string; min?: number; max?: number; help?: string }
  | { name: string; type: "textarea"; label: string; min?: number; max?: number; help?: string }
  /** Rich text = plain string with a tiny marker format, see src/lib/cms/rich.tsx. Never raw HTML. */
  | { name: string; type: "richtext"; label: string; min?: number; max?: number; help?: string }
  | { name: string; type: "image"; label: string; help?: string }
  | { name: string; type: "link"; label: string; help?: string }
  | { name: string; type: "select"; label: string; options: { value: string; label: string }[]; help?: string }
  | { name: string; type: "number"; label: string; min?: number; max?: number; integer?: boolean; help?: string }
  | { name: string; type: "boolean"; label: string; help?: string }
  | { name: string; type: "list"; label: string; fields: FieldDef[]; max?: number; help?: string };

export type SectionDef<T = unknown> = {
  key: string;
  label: string;
  /** Group shown in the admin (page name). */
  page: string;
  fields: FieldDef[];
  defaults: T;
};

function fieldSchema(f: FieldDef): Schema<unknown> {
  switch (f.type) {
    case "text":
      return v.string({ min: f.min, max: f.max ?? 300, trim: false });
    case "textarea":
    case "richtext":
      return v.string({ min: f.min, max: f.max ?? 5000, trim: false });
    case "image": {
      const s = v.string({ max: 500 });
      return (i, p) => {
        const r = s(i, p);
        return r.ok && !isSafeImage(r.value) ? { ok: false, errors: [{ path: p, message: "Use a /path or an https:// image URL." }] } : r;
      };
    }
    case "link": {
      const s = v.string({ max: 500 });
      return (i, p) => {
        const r = s(i, p);
        return r.ok && !isSafeLink(r.value)
          ? { ok: false, errors: [{ path: p, message: "Allowed: https, http, mailto, tel, /path, #anchor." }] }
          : r;
      };
    }
    case "select":
      return v.oneOf(f.options.map((o) => o.value));
    case "boolean":
      return v.boolean();
    case "number":
      return (i, p) => {
        if (typeof i !== "number" || !Number.isFinite(i)) return { ok: false, errors: [{ path: p, message: "Must be a number." }] };
        if (f.integer && !Number.isInteger(i)) return { ok: false, errors: [{ path: p, message: "Must be a whole number." }] };
        if (f.min !== undefined && i < f.min) return { ok: false, errors: [{ path: p, message: `At least ${f.min}.` }] };
        if (f.max !== undefined && i > f.max) return { ok: false, errors: [{ path: p, message: `At most ${f.max}.` }] };
        return { ok: true, value: i };
      };
    case "list":
      return v.array(objectSchema(f.fields), { max: f.max ?? 50 });
  }
}

function objectSchema(fields: FieldDef[]) {
  return v.object(Object.fromEntries(fields.map((f) => [f.name, fieldSchema(f)])));
}

/** Strict schema used when saving. Every declared field is required. */
export function sectionSchema(fields: FieldDef[]) {
  return objectSchema(fields);
}

function isObj(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/**
 * Lenient read: for each key in `defaults`, use the stored value when it has the same type, otherwise the default.
 * A stored version that misses a field (older schema) therefore never crashes a page.
 */
export function mergeWithDefaults<T>(defaults: T, value: unknown): T {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(value)) return defaults;
    return value.map((item, i) => mergeWithDefaults(defaults[i] ?? defaults[0] ?? item, item)) as T;
  }
  if (isObj(defaults)) {
    if (!isObj(value)) return defaults;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(defaults)) out[k] = mergeWithDefaults(defaults[k], value[k]);
    return out as T;
  }
  return (typeof value === typeof defaults ? value : defaults) as T;
}
