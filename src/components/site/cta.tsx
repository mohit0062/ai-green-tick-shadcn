import * as React from "react";
import { cn } from "@/lib/utils";
import { signupHref } from "@/lib/cms/signup";
import { CtaLink, DEMO_URL, SIGNUP_URL } from "./cta-link";
import { Container, Section } from "./layout";
import { SectionHeading } from "./typography";

export { CtaLink, DEMO_URL, SIGNUP_URL };

/** Standard "Start free trial / Book a demo" pair. */
export async function CtaPair({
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
      <CtaLink href={await signupHref(primaryHref)} variant={dark ? "action" : "fintech"}>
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
