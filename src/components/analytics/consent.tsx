"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { CONSENT_COOKIE, formatConsent, parseConsent, type Consent } from "@/lib/cms/analytics";
import { trackEvent } from "@/lib/analytics/track";

type Ids = { ga4Id: string; clarityId: string; metaPixelId: string; adsId: string; adsLabel: string };

const MAX_AGE = 60 * 60 * 24 * 180;

function readCookie(): Consent | null {
  const m = document.cookie.split("; ").find((c) => c.startsWith(CONSENT_COOKIE + "="));
  return parseConsent(m?.slice(CONSENT_COOKIE.length + 1));
}
function writeCookie(c: Consent) {
  document.cookie = `${CONSENT_COOKIE}=${formatConsent(c)}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
}
function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/**
 * Cookie notice and tag loader. Rendered only when at least one tag ID is set (the server decides).
 * Consent Mode v2: every signal starts "denied"; tags are loaded only after the visitor accepts the matching group
 * (analytics: Google Analytics, Clarity; ads: Meta Pixel, Google Ads). The choice lives in a first-party cookie.
 */
export function ConsentManager({ ids }: { ids: Ids }) {
  const path = usePathname();
  const isAdmin = path === "/admin" || path.startsWith("/admin/");
  const [view, setView] = React.useState<"closed" | "notice" | "settings">("closed");
  const [draft, setDraft] = React.useState<Consent>({ analytics: false, ads: false });
  const loaded = React.useRef({ gtag: false, clarity: false, pixel: false });
  const first = React.useRef(true);
  const idsRef = React.useRef(ids);
  React.useEffect(() => {
    idsRef.current = ids;
  });

  const apply = React.useCallback((c: Consent) => {
    const i = idsRef.current;
    const w = window;
    const st = (w.__ais = w.__ais ?? {});
    const useGa = c.analytics && !!i.ga4Id;
    const useAds = c.ads && !!i.adsId;
    w.gtag?.("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.ads ? "granted" : "denied",
      ad_user_data: c.ads ? "granted" : "denied",
      ad_personalization: c.ads ? "granted" : "denied",
    });
    if ((useGa || useAds) && !loaded.current.gtag) {
      loaded.current.gtag = true;
      addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(useGa ? i.ga4Id : i.adsId)}`);
      w.gtag?.("js", new Date());
    }
    if (useGa && !st.ga4) {
      w.gtag?.("config", i.ga4Id);
      st.ga4 = true;
    }
    if (useAds && !st.ads) {
      w.gtag?.("config", i.adsId);
      st.ads = { id: i.adsId, label: i.adsLabel };
    }
    if (c.analytics && i.clarityId && !loaded.current.clarity) {
      loaded.current.clarity = true;
      type Clarity = ((...a: unknown[]) => void) & { q?: unknown[][] };
      const cw = w as unknown as { clarity?: Clarity };
      if (!cw.clarity) {
        const f: Clarity = (...a: unknown[]) => {
          (f.q = f.q ?? []).push(a);
        };
        cw.clarity = f;
      }
      addScript(`https://www.clarity.ms/tag/${encodeURIComponent(i.clarityId)}`);
    }
    if (c.ads && i.metaPixelId && !loaded.current.pixel) {
      loaded.current.pixel = true;
      if (!w.fbq) {
        const q: unknown[][] = [];
        const f = ((...a: unknown[]) => void q.push(a)) as unknown as Window["fbq"] & { queue?: unknown[][]; loaded?: boolean; version?: string };
        f!.queue = q;
        f!.loaded = true;
        f!.version = "2.0";
        w.fbq = f;
        // The real library replaces the queue stub and replays what was queued.
        addScript("https://connect.facebook.net/en_US/fbevents.js");
      }
      w.fbq?.("init", i.metaPixelId);
      w.fbq?.("track", "PageView");
      st.pixel = true;
    }
  }, []);

  // Start: set Consent Mode defaults, then apply a saved choice or show the notice.
  React.useEffect(() => {
    if (isAdmin) return;
    const w = window;
    w.dataLayer = w.dataLayer ?? [];
    if (!w.gtag) {
      w.gtag = function () {
        // gtag.js reads `arguments` objects from dataLayer, not arrays.
        // eslint-disable-next-line prefer-rest-params
        (w.dataLayer as unknown[]).push(arguments);
      };
      w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500 });
    }
    const saved = readCookie();
    if (saved) {
      setDraft(saved);
      apply(saved);
    } else setView("notice");
  }, [isAdmin, apply]);

  // Pixel page views for later client-side navigations (the first one is sent when the pixel starts).
  React.useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.__ais?.pixel) window.fbq?.("track", "PageView");
  }, [path]);

  // Click events by delegation, plus any link to #cookie-settings reopens the choices.
  React.useEffect(() => {
    if (isAdmin) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      if (href === "#cookie-settings") {
        e.preventDefault();
        setDraft(readCookie() ?? { analytics: false, ads: false });
        setView("settings");
        return;
      }
      let u: URL;
      try {
        u = new URL(href, location.href);
      } catch {
        return;
      }
      if (u.hostname === "wa.me" || u.hostname === "api.whatsapp.com") trackEvent("whatsapp_click", { link_url: u.origin + u.pathname });
      else if (u.origin === location.origin && u.pathname.replace(/\/$/, "") === "/book-a-demo") trackEvent("book_demo_click", { from_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [isAdmin]);

  function choose(c: Consent) {
    const before = readCookie();
    writeCookie(c);
    setDraft(c);
    setView("closed");
    // A tag that is already running cannot be unloaded: start clean when a group is turned off.
    if ((before?.analytics && !c.analytics) || (before?.ads && !c.ads)) location.reload();
    else apply(c);
  }

  if (isAdmin || view === "closed") return null;

  const btn = "h-9 rounded-full px-4 text-[13px] font-semibold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed bottom-3 left-3 right-24 z-[70] max-w-[380px] rounded-2xl border border-line bg-white p-4 text-[13px] leading-relaxed text-body shadow-[0_10px_40px_rgba(2,44,34,0.15)] sm:bottom-5 sm:left-5 sm:right-auto"
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      <p className="m-0 mb-1 text-[15px] font-semibold text-ink" style={{ fontFamily: "var(--font-sora), sans-serif" }}>
        Cookies on this site
      </p>
      {view === "notice" ? (
        <>
          <p className="m-0 mb-3">We use cookies to count visits and measure our ads. You decide. Necessary cookies are always on.</p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={`${btn} bg-brand text-white hover:bg-brand-dark`} onClick={() => choose({ analytics: true, ads: true })}>
              Accept
            </button>
            <button type="button" className={`${btn} border border-line bg-white text-ink hover:bg-slate-50`} onClick={() => choose({ analytics: false, ads: false })}>
              Reject
            </button>
            <button type="button" className={`${btn} px-2 text-brand underline underline-offset-4`} onClick={() => setView("settings")}>
              Settings
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="mb-3 grid gap-2">
            <label className="flex items-start gap-2">
              <input type="checkbox" checked disabled className="mt-1 accent-[#059669]" />
              <span>
                <b className="text-ink">Necessary</b>, always on.
              </span>
            </label>
            {(ids.ga4Id || ids.clarityId) && (
              <label className="flex items-start gap-2">
                <input type="checkbox" checked={draft.analytics} onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })} className="mt-1 accent-[#059669]" />
                <span>
                  <b className="text-ink">Analytics</b>: how people use the site.
                </span>
              </label>
            )}
            {(ids.metaPixelId || ids.adsId) && (
              <label className="flex items-start gap-2">
                <input type="checkbox" checked={draft.ads} onChange={(e) => setDraft({ ...draft, ads: e.target.checked })} className="mt-1 accent-[#059669]" />
                <span>
                  <b className="text-ink">Ads</b>: measure which ads bring leads.
                </span>
              </label>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={`${btn} bg-brand text-white hover:bg-brand-dark`} onClick={() => choose(draft)}>
              Save choice
            </button>
            <button type="button" className={`${btn} border border-line bg-white text-ink hover:bg-slate-50`} onClick={() => choose({ analytics: false, ads: false })}>
              Reject
            </button>
          </div>
        </>
      )}
    </div>
  );
}
