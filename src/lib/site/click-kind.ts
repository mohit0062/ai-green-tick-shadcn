export type ClickKind = "whatsapp" | "signup" | "demo" | "sales" | "phone" | "email";

/**
 * Which tracked button a link is, or null. `href` is the link's address, `text` its visible words.
 * Order matters: phone, email and WhatsApp by address first, then the demo page, then sign-up by address, then words.
 * shortcut: sign-up and sales are found by address ("/signup") and button words. A sign-up button with other words
 * and another address is not counted. Add a data-track attribute to such a link if that happens.
 */
export function classifyLink(href: string, text: string): ClickKind | null {
  const h = href.trim();
  if (/^tel:/i.test(h)) return "phone";
  if (/^mailto:/i.test(h)) return "email";
  let path = h;
  let host = "";
  try {
    const u = new URL(h, "https://site.invalid");
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    host = u.hostname.toLowerCase();
    path = u.pathname;
  } catch {
    return null;
  }
  if (host === "wa.me" || host.endsWith(".whatsapp.com") || host === "whatsapp.com") return "whatsapp";
  const t = text.replace(/\s+/g, " ").trim().toLowerCase();
  if (/(^|\/)book-a-demo\/?$/i.test(path) || /\bbook (a |your )?(free )?demo\b/.test(t)) return "demo";
  if (/talk to sales|contact sales/.test(t)) return "sales";
  if (/\/signup\/?$/i.test(path) || /^(get started|start free|start for free|sign ?up|try for free)\b/.test(t)) return "signup";
  return null;
}
