import path from "node:path";

/** Data directory for uploads and backup folders: ADMIN_DATA_DIR (default ./data). Gitignored. The database is no longer in it. */
export function dataDir() {
  return path.resolve(/*turbopackIgnore: true*/ process.env.ADMIN_DATA_DIR || "data");
}
