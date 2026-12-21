import { Container } from "./layout";
import { CtaLink } from "./cta";
import { Eyebrow, Lead } from "./typography";

/** 404 screen (used by app/not-found and /error). */
export function NotFoundView() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-mint-soft)_0%,#fff_100%)]" />
      <Container className="flex flex-col items-center gap-6 text-center">
        <Eyebrow icon="fa-solid fa-triangle-exclamation">Page not found</Eyebrow>
        <h1 className="font-heading text-[96px] leading-none font-bold tracking-[-0.04em] text-brand sm:text-[160px]">404</h1>
        <Lead className="max-w-[520px]">Oh no! This page doesn’t exist. Check the URL or go back home to continue.</Lead>
        <CtaLink href="/" size="fintech" icon="fa-solid fa-arrow-left">
          Back home
        </CtaLink>
      </Container>
    </section>
  );
}
