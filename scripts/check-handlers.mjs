#!/usr/bin/env node
// Fails if any route handler under src/app/api does not go through route({ permission: ... }).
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
// Every admin panel page must check the session (requirePageSession) or render the Placeholder, which does.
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
      if (!/\b(requirePageSession|Placeholder)\b/.test(src) && !p.endsWith(path.join("denied", "page.tsx"))) badPages.push(path.relative(process.cwd(), p));
    }
  }
})(path.resolve("src/app/admin/(panel)"));

if (bad.length || badPages.length) {
  if (bad.length) console.error("Handlers without an explicit permission:\n  " + bad.join("\n  "));
  if (badPages.length) console.error("Panel pages without requirePageSession or Placeholder:\n  " + badPages.join("\n  "));
  process.exit(1);
}
console.log(`ok: ${count} handlers, all use route({ permission }); ${pages} panel pages check the session`);
