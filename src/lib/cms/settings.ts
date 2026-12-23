import "server-only";

/**
 * Shared touch points, pre-created by the foundation so later branches only add files.
 * They return the defaults today. Branch "menus + SEO + settings" (migration 004) replaces the bodies
 * with real reads (via the ContentStore interface) and must keep these signatures.
 * Reads must never throw: on any failure return `defaults`.
 */
export async function getSetting<T>(_key: string, defaults: T): Promise<T> {
  return defaults;
}

/** Menu by name ("header" | "footer" | ...). Menu JSON shape is defined in docs/cms-contract.md. */
export async function getMenu<T>(_name: string, defaults: T): Promise<T> {
  return defaults;
}
