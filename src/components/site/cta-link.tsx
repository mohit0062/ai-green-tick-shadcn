import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Kept apart from cta.tsx: the header (a client component) imports this file, and cta.tsx reads settings on the server.
export const SIGNUP_URL = "https://ai-greentick-dashboard-one.vercel.app/signup";
export const DEMO_URL = "/book-a-demo";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "fintech" | "fintechOutline" | "action" | "onDark";
  size?: "fintech" | "cta";
  icon?: string | false;
  className?: string;
};

/** Button rendered as a link (internal → next/link, external → new tab). */
export function CtaLink({ href, children, variant = "fintech", size = "cta", icon = "fa-solid fa-arrow-right", className }: CtaLinkProps) {
  const external = /^https?:/.test(href);
  return (
    <Button
      variant={variant}
      size={size}
      nativeButton={false}
      className={className}
      render={
        external ? <a href={href} target="_blank" rel="noopener noreferrer" /> : <Link href={href} />
      }
    >
      {children}
      {icon && <i className={cn(icon, "text-[0.85em]")} aria-hidden />}
    </Button>
  );
}
