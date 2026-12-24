"use client";

import { useEffect } from "react";
import { credit, type Touch } from "@/lib/server/leads/attribution";
import { classifyLink } from "@/lib/site/click-kind";

/**
 * First-party campaign capture and click counting for the public site. Renders nothing. No third-party script, no visitor id.
 *  - Cookie ais_ft = first touch (written once), ais_lt = last touch (written when a visit has utm values, an ad click id or an outside referrer).
 *    Each holds utm_source/medium/campaign/term/content, gclid, fbclid, the landing path and the referrer (address without its query).
 *    The server reads them when a form is sent (src/lib/server/forms/submit.ts).
 *  - A click on WhatsApp, sign-up, Book a Demo, Talk to Sales, phone or email links is posted to /api/track/click with the page and campaign.
 */
const DAYS = 90;
const LIMITS: Record<string, number> = { utm_source: 100, utm_medium: 100, utm_campaign: 150, utm_term: 150, utm_content: 150, gclid: 200, fbclid: 200, landing: 200, referrer: 200 };
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

function readCookie(name: string): Touch | null {
  for (const part of document.cookie.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) {
      try {
        return JSON.parse(decodeURIComponent(part.slice(i + 1).trim())) as Touch;
      } catch {
        return null;
      }
    }
  }
  return null;
}

function writeCookie(name: string, t: Touch) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(t))}; Max-Age=${DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
}

function capture() {
  const q = new URLSearchParams(location.search);
  const t: Record<string, string> = {};
  for (const k of PARAMS) {
    const x = q.get(k)?.trim();
    if (x) t[k] = x.slice(0, LIMITS[k]);
  }
  t.landing = location.pathname.slice(0, LIMITS.landing);
  let external = false;
  if (document.referrer) {
    try {
      const r = new URL(document.referrer);
      if (r.host !== location.host) {
        external = true;
        t.referrer = (r.origin + r.pathname).slice(0, LIMITS.referrer);
      }
    } catch {}
  }
  const campaign = PARAMS.some((k) => t[k]);
  if (!readCookie("ais_ft")) writeCookie("ais_ft", t);
  if (campaign || external) writeCookie("ais_lt", t);
}

function sendClick(kind: string, page: string) {
  const { campaign, source } = credit(readCookie("ais_ft"), readCookie("ais_lt"));
  try {
    void fetch("/api/track/click", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, page, campaign, source }) }).catch(() => {});
  } catch {}
}

export function LeadTracker() {
  useEffect(() => {
    try {
      capture();
    } catch {}
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const kind = classifyLink(a.getAttribute("href") ?? "", a.textContent ?? "");
      if (kind) sendClick(kind, location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
