import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Display title for page heroes (h1). */
export function DisplayTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-heading text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-heading sm:text-[56px] lg:text-[72px]",
        className,
      )}
      {...props}
    />
  );
}

/** Section title (h2). */
export function SectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-heading text-[32px] leading-[1.1] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[42px] lg:text-[52px]",
        className,
      )}
      {...props}
    />
  );
}

/** Card / block title (h3). */
export function BlockTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn("font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-heading", className)}
      {...props}
    />
  );
}

/** Lead paragraph under a title. */
export function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-base leading-relaxed text-body sm:text-[17px]", className)} {...props} />;
}

/** Small uppercase label above a title. */
export function Eyebrow({
  className,
  dark,
  icon,
  children,
}: {
  className?: string;
  dark?: boolean;
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <Badge variant={dark ? "eyebrowDark" : "eyebrow"} className={className}>
      {icon && <i className={cn(icon, "text-[12px]")} aria-hidden />}
      {children}
    </Badge>
  );
}

type SectionHeadingProps = {
  eyebrow?: React.ReactNode;
  eyebrowIcon?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  /** Render the title as h1 (page hero) instead of h2. */
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
};

/** Eyebrow + title + description block used at the top of sections. */
export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = "center",
  dark,
  as = "h2",
  className,
  children,
}: SectionHeadingProps) {
  const Title = as === "h1" ? DisplayTitle : SectionTitle;
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-[820px] items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow dark={dark} icon={eyebrowIcon}>
          {eyebrow}
        </Eyebrow>
      )}
      <Title className={cn(dark && "text-white")}>{title}</Title>
      {description && (
        <Lead className={cn(align === "center" && "max-w-[680px]", dark && "text-white/75")}>{description}</Lead>
      )}
      {children}
    </div>
  );
}
