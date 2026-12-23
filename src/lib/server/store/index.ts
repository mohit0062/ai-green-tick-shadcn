import "server-only";
import type { ContentStore } from "./types";
import { sqliteStore } from "./sqlite-store";

/** Swap point: return another ContentStore implementation here to change the backend. */
export function getStore(): ContentStore {
  return sqliteStore;
}
export type * from "./types";
