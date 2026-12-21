"use client";

import * as React from "react";
import "./motion.css";

const SELECTOR = [
  "section h2",
  "section .api-card",
  "section article",
  "section .grid > *",
  "section ol > li",
  "[data-reveal]",
].join(",");

/**
 * Fades/slides content in as it scrolls into view (staggered within a row).
 * Anything already on screen at load is left alone, so there is no flash.
 */
export function ScrollReveal({ root = "main" }: { root?: string }) {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = document.querySelector(root);
    if (!scope) return;
    const els = Array.from(scope.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.closest("[data-no-reveal]") && !el.parentElement?.closest(".gtm-reveal") && el.getBoundingClientRect().top > window.innerHeight,
    );
    // avoid nesting: drop elements whose ancestor is also in the list
    const set = new Set(els);
    const list = els.filter((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
      return true;
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("gtm-in");
          window.setTimeout(() => {
            el.classList.remove("gtm-reveal", "gtm-in");
            el.style.transitionDelay = "";
          }, 1100);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of list) {
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [el];
      el.style.transitionDelay = `${(sibs.indexOf(el) % 4) * 90}ms`;
      el.classList.add("gtm-reveal");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of list) el.classList.remove("gtm-reveal", "gtm-in");
    };
  }, [root]);
  return null;
}
