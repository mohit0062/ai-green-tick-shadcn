import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Page-width wrapper used by every section (1330px content + 20px gutters). */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1370px] px-5", className)} {...props} />;
}

const sectionVariants = cva("relative", {
  variants: {
    tone: {
      default: "",
      soft: "bg-soft",
      mint: "bg-mint-soft",
      brand: "bg-brand text-white/80 [&_h1,&_h2,&_h3,&_h4]:text-white",
      ink: "bg-ink text-white/75 [&_h1,&_h2,&_h3,&_h4]:text-white",
    },
    space: {
      none: "",
      sm: "py-12 lg:py-16",
      md: "py-16 lg:py-24",
      lg: "py-20 lg:py-[120px]",
    },
  },
  defaultVariants: { tone: "default", space: "md" },
});

export type SectionProps = React.ComponentProps<"section"> & VariantProps<typeof sectionVariants>;

/** Vertical rhythm + background tone for a page section. */
export function Section({ className, tone, space, ...props }: SectionProps) {
  return <section className={cn(sectionVariants({ tone, space }), className)} {...props} />;
}
