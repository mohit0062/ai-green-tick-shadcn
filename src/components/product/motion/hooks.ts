"use client";

import * as React from "react";

const RM = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM).matches,
    () => false,
  );
}

/** True while the element is on screen (so loops pause when scrolled away). */
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/**
 * Steps 0 → total while active, holds on the last frame, then loops.
 * With reduced motion it jumps straight to the final frame.
 */
export function useStepper(total: number, active: boolean, ms = 1200, hold = 2600) {
  const reduced = useReducedMotion();
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    if (reduced || !active) return;
    const t = window.setTimeout(() => setStep((s) => (s >= total ? 0 : s + 1)), step >= total ? hold : ms);
    return () => window.clearTimeout(t);
  }, [step, active, reduced, total, ms, hold]);
  return reduced ? total : step;
}
