/**
 * Browser-side event sender. Does nothing until a tag has been loaded after the visitor said yes
 * (the consent component fills `window.__ais`). Safe to call anywhere on the client.
 */
export type AisState = { ga4?: boolean; pixel?: boolean; ads?: { id: string; label: string } };
export type TrackName = "generate_lead" | "whatsapp_click" | "book_demo_click";

declare global {
  interface Window {
    __ais?: AisState;
    dataLayer?: unknown[];
    gtag?: (...a: unknown[]) => void;
    fbq?: (...a: unknown[]) => void;
  }
}

const PIXEL: Record<TrackName, [string, string]> = {
  generate_lead: ["track", "Lead"],
  whatsapp_click: ["track", "Contact"],
  book_demo_click: ["track", "Schedule"],
};

export function trackEvent(name: TrackName, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  const s = window.__ais;
  if (!s) return;
  try {
    if (s.ga4 && window.gtag) window.gtag("event", name, params);
    if (s.pixel && window.fbq) window.fbq(PIXEL[name][0], PIXEL[name][1], params);
    // Ads counts a conversion only for a finished lead, so clicks do not inflate it.
    if (name === "generate_lead" && s.ads?.label && window.gtag) window.gtag("event", "conversion", { send_to: `${s.ads.id}/${s.ads.label}` });
  } catch {
    /* tracking must never break the page */
  }
}
