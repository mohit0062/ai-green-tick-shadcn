import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PillBadge } from "@/components/shared/pill-badge";

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  highlights?: string[];
  imageSrc?: string;
  imageAlt?: string;
  rightSlot?: React.ReactNode;
}

export function PageHero({
  badge,
  title,
  subtitle,
  primaryCtaText = "Start free trial",
  primaryCtaHref = "https://ai-greentick-dashboard-one.vercel.app/signup",
  secondaryCtaText = "Book a Demo",
  secondaryCtaHref = "/book-a-demo",
  highlights,
  imageSrc,
  imageAlt = "AI GreenTick Platform",
  rightSlot,
}: PageHeroProps) {
  return (
    <section className="pt-14 pb-16 lg:pt-20 lg:pb-24 px-5 lg:px-8">
      <div className="mxw-1330 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <PillBadge variant="teal">{badge}</PillBadge>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.13] tracking-tight text-[#0f172a]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
            {subtitle}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm font-medium text-[#0f172a]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={primaryCtaHref}
              target={primaryCtaHref.startsWith("http") ? "_blank" : undefined}
              rel={primaryCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <Button className="fintech-btn h-12 px-6 text-base gap-2">
                {primaryCtaText}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <Link href={secondaryCtaHref}>
              <Button variant="outline" className="fintech-btn--white h-12 px-6 text-base">
                {secondaryCtaText}
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          {rightSlot ? (
            rightSlot
          ) : imageSrc ? (
            <div className="rounded-3xl border border-[#e2e8f0] bg-white p-3 shadow-xl">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
