#!/usr/bin/env node
// Fails if any route handler under src/app/api does not go through route({ permission: ... }),
// or if any admin panel page does not call requirePageSession(...).
// Run: npm run admin:check
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("src/app/api");
const bad = [];
let count = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === "route.ts") {
      // /api/health is the public Docker/nginx health check: no session, answers only ok or down, reads nothing private.
      if (p === path.join(root, "health", "route.ts")) continue;
      // /api/internal/revalidate checks the ADMIN_SECRET itself (called only by the app at start-up).
      if (p === path.join(root, "internal", "revalidate", "route.ts")) continue;
      // /api/track/click is public and does its own origin check, size limit and rate limit with a hashed key (the route() wrapper
      // would store the raw visitor address in its counter). Covered by scripts/tests/leads.mjs.
      if (p === path.join(root, "track", "click", "route.ts")) continue;
      const src = fs.readFileSync(p, "utf8");
      const exported = [...src.matchAll(/export\s+(?:const|async function|function)\s+(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/g)];
      for (const m of exported) {
        count++;
        const re = new RegExp(`export\\s+const\\s+${m[1]}\\s*=\\s*route(?:<[^]*?>)?\\(\\s*\\{[^]*?permission:\\s*"[a-z_.]+"`);
        if (!re.test(src)) bad.push(`${path.relative(process.cwd(), p)} ${m[1]}`);
      }
    }
  }
})(root);

// Every admin panel page must CALL requirePageSession(...) itself (an import alone is not enough),
// or render <Placeholder .../>, and then components/admin/placeholder.tsx must itself call it.
const CALL = /\brequirePageSession\s*\(/;
const placeholderSrc = fs.readFileSync(path.resolve("src/components/admin/placeholder.tsx"), "utf8");
const placeholderOk = CALL.test(placeholderSrc);
const badPages = [];
let pages = 0;
(function walkPages(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkPages(p);
    else if (e.name === "page.tsx") {
      pages++;
      const src = fs.readFileSync(p, "utf8");
      // "denied" is static text shown inside the signed-in panel layout; it reads no data.
      if (p.endsWith(path.join("denied", "page.tsx"))) continue;
      const viaPlaceholder = /<Placeholder\b/.test(src) && placeholderOk;
      if (!CALL.test(src) && !viaPlaceholder) badPages.push(path.relative(process.cwd(), p));
    }
  }
})(path.resolve("src/app/admin/(panel)"));

if (pages === 0) {
  console.error("No admin panel pages found: the check would pass for nothing.");
  process.exit(1);
}
if (bad.length || badPages.length) {
  if (bad.length) console.error("Handlers without an explicit permission:\n  " + bad.join("\n  "));
  if (badPages.length) console.error("Panel pages that do not call requirePageSession(...):\n  " + badPages.join("\n  "));
  process.exit(1);
}
console.log(`ok: ${count} handlers, all use route({ permission }); ${pages} panel pages call requirePageSession`);
