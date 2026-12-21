import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BlockTitle } from "./typography";

const iconBoxVariants = cva("inline-flex shrink-0 items-center justify-center", {
  variants: {
    tone: {
      teal: "bg-teal/10 text-teal",
      brand: "bg-brand text-white",
      action: "bg-action/15 text-brand",
      white: "bg-white text-teal shadow-card",
    },
    size: {
      sm: "size-10 rounded-lg text-base",
      md: "size-12 rounded-xl text-xl",
      lg: "size-14 rounded-2xl text-2xl",
    },
  },
  defaultVariants: { tone: "teal", size: "md" },
});

/** Font Awesome icon in a tinted square. `icon` is the FA class list, e.g. "fa-solid fa-bolt". */
export function IconBox({
  icon,
  tone,
  size,
  className,
}: { icon: string; className?: string } & VariantProps<typeof iconBoxVariants>) {
  return (
    <span className={cn(iconBoxVariants({ tone, size }), className)} aria-hidden>
      <i className={icon} />
    </span>
  );
}

const surfaceVariants = cva("relative rounded-2xl text-body ring-0", {
  variants: {
    variant: {
      default: "border border-line bg-white shadow-card",
      soft: "border border-line bg-soft",
      mint: "border border-teal/15 bg-mint-soft",
      brand: "bg-brand text-white/80 [&_h3]:text-white",
      ghost: "bg-transparent",
    },
    interactive: {
      true: "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-brand/40 hover:shadow-card-hover",
      false: "",
    },
    padding: {
      none: "p-0",
      sm: "p-5",
      md: "p-6 lg:p-7",
      lg: "p-7 lg:p-10",
    },
  },
  defaultVariants: { variant: "default", interactive: false, padding: "md" },
});

export type SurfaceProps = React.ComponentProps<typeof Card> & VariantProps<typeof surfaceVariants>;

/** The one card surface of the site (shadcn Card with design-system variants). */
export function Surface({ className, variant, interactive, padding, ...props }: SurfaceProps) {
  return <Card className={cn("gap-0 overflow-visible py-0", surfaceVariants({ variant, interactive, padding }), className)} {...props} />;
}

type FeatureCardProps = {
  icon?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  layout?: "stack" | "row";
} & Pick<SurfaceProps, "variant">;

/** Icon + title + text card. */
export function FeatureCard({ icon, title, description, children, className, layout = "stack", variant }: FeatureCardProps) {
  return (
    <Surface
      variant={variant}
      interactive
      className={cn(layout === "row" ? "flex-row items-start gap-4" : "gap-4", className)}
    >
      {icon && <IconBox icon={icon} />}
      <div className="flex flex-col gap-2">
        <BlockTitle>{title}</BlockTitle>
        {description && <p className="text-[15px] leading-relaxed">{description}</p>}
        {children}
      </div>
    </Surface>
  );
}

/** Big number + label. */
export function Stat({ value, label, className, dark }: { value: React.ReactNode; label: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className={cn("font-heading text-4xl font-bold tracking-[-0.03em] lg:text-5xl", dark ? "text-white" : "text-heading")}>
        {value}
      </span>
      <span className={cn("text-sm", dark ? "text-white/70" : "text-body")}>{label}</span>
    </div>
  );
}

/** Checkmark list. */
export function CheckList({
  items,
  className,
  dark,
  icon = "fa-solid fa-circle-check",
}: {
  items: React.ReactNode[];
  className?: string;
  dark?: boolean;
  icon?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item, i) => (
        <li key={i} className={cn("flex items-start gap-3 text-[15px] leading-relaxed", dark ? "text-white/85" : "text-heading")}>
          <i className={cn(icon, "mt-[5px] text-[15px]", dark ? "text-action" : "text-teal")} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
