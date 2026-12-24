import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const TRIAL_URL = "https://ai-greentick-dashboard-one.vercel.app/signup";

/** Primary + secondary CTA pair (original `.thm-btn.fintech-btn` / `--white`). */
export function CtaButtons({
  trialHref = TRIAL_URL,
  className,
  demoHref = "/book-a-demo",
  primaryLabel = "Start free trial",
  demoLabel = "Book a demo",
  ...props
}: React.ComponentProps<"div"> & { trialHref?: string; demoHref?: string; primaryLabel?: string; demoLabel?: string }) {
  return (
    <div className={className} {...props}>
      <Button
        variant="fintech"
        size="fintech"
        className="fintech-btn"
        nativeButton={false}
        render={<a href={trialHref} />}
      >
        {primaryLabel}
      </Button>
      <Button
        variant="fintechOutline"
        size="fintech"
        className="fintech-btn fintech-btn--white"
        nativeButton={false}
        render={<Link href={demoHref} />}
      >
        {demoLabel}
      </Button>
    </div>
  );
}

export function LinkButton({
  href,
  className,
  children,
  variant = "fintech",
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  variant?: "fintech" | "fintechOutline";
}) {
  return (
    <Button
      variant={variant}
      size="fintech"
      // `fintech-btn` hooks let the original theme CSS (scoped to .gt-home) apply, as on the source page.
      className={cn("fintech-btn", variant === "fintechOutline" && "fintech-btn--white", className)}
      nativeButton={false}
      render={<Link href={href} />}
    >
      {children}
    </Button>
  );
}
