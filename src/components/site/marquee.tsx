"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  className?: string;
  direction?: "left" | "right";
  /** Pixels per second. */
  speed?: number;
  pauseOnHover?: boolean;
  children: React.ReactNode;
};

/** Seamless infinite horizontal scroller (content is rendered twice). */
export function Marquee({ className, direction = "left", speed = 30, pauseOnHover, children }: MarqueeProps) {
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
    <div className={cn("group/marquee overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max animate-[gt-marquee-x_30s_linear_infinite] motion-reduce:animate-none",
          direction === "right" && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
          !duration && "[animation-play-state:paused]",
        )}
        style={duration ? { animationDuration: `${duration}s` } : undefined}
      >
        <div ref={copyRef} className="flex shrink-0">
          {children}
        </div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
