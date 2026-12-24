import "server-only";
import type { ContentStore } from "./types";
import { prismaStore } from "./prisma-store";

/** Swap point: return another ContentStore implementation here to change the backend. */
export function getStore(): ContentStore {
  return prismaStore;
}
export type * from "./types";
