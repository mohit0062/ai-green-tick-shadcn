// Node resolve hook for scripts/tests/b1.mjs: maps "@/x" to src/x and adds ".ts" to extensionless relative imports,
// so the pure TypeScript files under src/lib/cms can be imported without a build. Test-only.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

function withExt(p) {
  for (const c of [p, p + ".ts", p + ".tsx", path.join(p, "index.ts")]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = path.join(src, specifier.slice(2));
  else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  const hit = base && withExt(base);
  return hit ? next(pathToFileURL(hit).href, context) : next(specifier, context);
}
