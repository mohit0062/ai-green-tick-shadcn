import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./layout";
import { Eyebrow, DisplayTitle, Lead } from "./typography";

type PageHeroProps = {
  eyebrow?: React.ReactNode;
  eyebrowIcon?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons / extra content under the description. */
  children?: React.ReactNode;
  /** Visual under the hero copy (centered layout) or beside it (split layout). */
  media?: React.ReactNode;
  layout?: "center" | "split";
  className?: string;
};

/** Hero at the top of every inner page. */
export function PageHero({ eyebrow, eyebrowIcon, title, description, children, media, layout = "center", className }: PageHeroProps) {
  const split = layout === "split";
  return (
    <section className={cn("relative overflow-hidden pt-16 pb-16 lg:pt-24 lg:pb-24", className)}>
      {/* Brand backdrop: mint wash + faint grid, fading out at the bottom. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-mint-soft)_0%,#fff_100%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000_0%,transparent_85%)] bg-[linear-gradient(to_right,rgb(5_150_105/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(5_150_105/0.06)_1px,transparent_1px)] bg-[size:76px_76px]"
      />
      <Container className={cn(split && "grid items-center gap-12 lg:grid-cols-2")}>
        <div className={cn("flex flex-col gap-5", split ? "items-start" : "mx-auto max-w-[900px] items-center text-center")}>
          {eyebrow && <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>}
          <DisplayTitle>{title}</DisplayTitle>
          {description && <Lead className={cn(!split && "max-w-[680px]")}>{description}</Lead>}
          {children && <div className={cn("mt-2 flex flex-wrap gap-4", !split && "justify-center")}>{children}</div>}
        </div>
        {media && <div className={cn(!split && "mt-14")}>{media}</div>}
      </Container>
    </section>
  );
}
