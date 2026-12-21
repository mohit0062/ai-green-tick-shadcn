import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container, Section } from "./layout";
import { SectionHeading } from "./typography";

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

/** Standard "Start free trial / Book a demo" pair. */
export function CtaPair({
  primary = "Start free trial",
  primaryHref = SIGNUP_URL,
  secondary = "Book a Demo",
  secondaryHref = DEMO_URL,
  dark,
  className,
}: {
  primary?: string;
  primaryHref?: string;
  secondary?: string | false;
  secondaryHref?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <CtaLink href={primaryHref} variant={dark ? "action" : "fintech"}>
        {primary}
      </CtaLink>
      {secondary && (
        <CtaLink href={secondaryHref} variant={dark ? "onDark" : "fintechOutline"} icon={false}>
          {secondary}
        </CtaLink>
      )}
    </div>
  );
}

/** Closing call-to-action band used at the bottom of pages. */
export function CtaSection({
  eyebrow = "Ready to scale on WhatsApp?",
  title = "Turn every WhatsApp conversation into measurable revenue",
  description = "Launch the official WhatsApp Business API, broadcast campaigns, a shared team inbox and AI chatbots in under 10 minutes.",
  primary,
  primaryHref,
  secondary,
  secondaryHref,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  primary?: string;
  primaryHref?: string;
  secondary?: string | false;
  secondaryHref?: string;
}) {
  return (
    <Section space="md">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,var(--color-brand)_0%,var(--color-brand-dark)_50%,var(--color-ink)_100%)] px-6 py-14 sm:px-12 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(16_185_129/0.25),transparent_65%)]"
          />
          <SectionHeading dark eyebrow={eyebrow} eyebrowIcon="fa-solid fa-sparkles" title={title} description={description} className="relative">
            <CtaPair dark primary={primary} primaryHref={primaryHref} secondary={secondary} secondaryHref={secondaryHref} className="mt-4 justify-center" />
          </SectionHeading>
        </div>
      </Container>
    </Section>
  );
}
