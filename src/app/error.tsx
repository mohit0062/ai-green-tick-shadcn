"use client";

import Link from "next/link";

/** Shown inside the site (header and footer stay) when a page breaks while loading. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-mint-soft)_0%,#fff_100%)]" />
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-6 px-6 text-center">
        <p className="m-0 text-sm font-semibold uppercase tracking-[0.08em] text-brand">Something went wrong</p>
        <h1 className="m-0 font-heading text-4xl font-bold tracking-[-0.02em] text-sage sm:text-5xl">This page did not load.</h1>
        <p className="m-0 text-lg text-body">It is not your fault. Please try again. If it keeps happening, go back to the home page.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="cursor-pointer rounded-full border-0 bg-sage px-6 py-3 font-heading text-base font-semibold text-white hover:bg-forest"
          >
            Try again
          </button>
          <Link href="/" className="rounded-full border border-sage px-6 py-3 font-heading text-base font-semibold text-sage no-underline hover:bg-mint-soft">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
