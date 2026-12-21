"use client";

import * as React from "react";

/**
 * Re-creates the original page's scroll effects:
 * - WOW.js reveals (`.wow` + `data-wow-delay` / `data-wow-duration`, animate.css names)
 * - Odometer count-up on `.xbo[data-count]`
 */
export function HomeEffects({ root: rootSelector = ".gt-home" }: { root?: string }) {
  React.useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const wowEls = Array.from(root.querySelectorAll<HTMLElement>(".wow"));
    const counters = Array.from(root.querySelectorAll<HTMLElement>(".xbo[data-count]"));
    // gsap reveals from the original main.js (heroTitleUp / xbFadeUpContent / xbFadeUpItem)
    const gsapEls = Array.from(
      root.querySelectorAll<HTMLElement>(".heroTitleUp, .xbFadeUpContent, .xbFadeUpItem")
    );

    const gsapReveal = (el: HTMLElement) => {
      const delay = el.dataset.animationDelay;
      if (delay) el.style.animationDelay = delay;
      el.classList.add("gt-in");
    };

    const reveal = (el: HTMLElement) => {
      const { wowDelay, wowDuration } = el.dataset;
      if (wowDelay) el.style.animationDelay = wowDelay;
      if (wowDuration) el.style.animationDuration = wowDuration;
      el.classList.add("animated");
    };

    const countUp = (el: HTMLElement) => {
      const target = Number((el.dataset.count ?? "0").replace(/,/g, ""));
      const duration = 2000;
      const start = performance.now();
      const fmt = new Intl.NumberFormat("en-US");
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt.format(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.classList.contains("wow")) reveal(el);
          else if (el.dataset.count) countUp(el);
          else gsapReveal(el);
          io.unobserve(el);
        }
      },
      { threshold: 0 }
    );

    wowEls.forEach((el) => io.observe(el));
    counters.forEach((el) => io.observe(el));
    gsapEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootSelector]);

  return null;
}
