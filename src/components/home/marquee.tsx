"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  /** Classes of the original marquee wrapper (e.g. "fs-brand-marquee-wrap o-hidden"). */
  className?: string;
  direction?: "left" | "right";
  /** Pixels per second — same unit as the original jQuery.Marquee `speed` option. */
  speed?: number;
  /** jQuery.Marquee `pauseOnHover` (used by the original `.marquee-left-2`). */
  pauseOnHover?: boolean;
  children: React.ReactNode;
};

/**
 * Continuous duplicated marquee, replacing jQuery.Marquee
 * (`duplicated: true, gap: 0, startVisible: true`).
 */
export function Marquee({ className, direction = "left", speed = 20, pauseOnHover, children }: MarqueeProps) {
  const copyRef = React.useRef<HTMLDivElement>(null);
  const [duration, setDuration] = React.useState<number | null>(null);

  React.useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const update = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) setDuration(width / speed);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [speed]);

  return (
    // Inline overflow like jQuery.Marquee sets, so page CSS can't override it.
    <div className={cn("overflow-hidden", className)} style={{ overflow: "hidden" }}>
      <div
        className="gt-marquee-track"
        data-direction={direction}
        data-pause-on-hover={pauseOnHover || undefined}
        style={duration ? { animationDuration: `${duration}s` } : { animationPlayState: "paused" }}
      >
        <div ref={copyRef} className="gt-marquee-copy">
          {children}
        </div>
        <div className="gt-marquee-copy" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
