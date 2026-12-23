"use client";

import * as React from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Briefcase,
  GraduationCap,
  HeartPulse,
  Megaphone,
  ShoppingBag,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { LinkButton } from "./cta-buttons";
import type { HomeIndustries } from "@/cms/sections/home-industries";

/*
 * Section 08 — Industry solutions, laid out like the "Real Results" story slider.
 * Content comes from the CMS section "home.industries" (read in the server page and passed in).
 * The badge icon follows the card position.
 */
const ICONS: LucideIcon[] = [ShoppingBag, GraduationCap, Briefcase, UtensilsCrossed, HeartPulse, Megaphone];

export function IndustrySection({ content: c }: { content: HomeIndustries }) {
  const industries = c.industries;
  const [api, setApi] = React.useState<CarouselApi>();
  const [plugins] = React.useState(() => [Autoplay({ delay: 5000, stopOnInteraction: false })]);

  return (
    <section className="gt-ind pos-rel pt-125" id="industries">
      <div className="container mxw-1330">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start", duration: 25 }}
          plugins={plugins}
          className="fs-story-wrpper o-hidden pos-rel"
        >
          <div className="fs-story-top plr-20 ul_li_between gt-ind-top">
            <div className="sec-title gt-ind-head">
              <p className="gt-eco-eyebrow">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
            </div>
            <div className="fs-slider-btn">
              <Button
                variant="ghost"
                nativeButton={false}
                render={<div role="button" tabIndex={0} aria-label="Previous industry" />}
                className="swiper-button-prev p-0"
                onClick={() => api?.scrollPrev()}
              >
                <img src="/assets/img/icon/left-arrow.svg" alt="" />
              </Button>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<div role="button" tabIndex={0} aria-label="Next industry" />}
                className="swiper-button-next p-0"
                onClick={() => api?.scrollNext()}
              >
                <img src="/assets/img/icon/right-arrow03.svg" alt="" />
              </Button>
            </div>
          </div>
          <div className="fs-story-slider">
            <CarouselContent className="-ml-[30px] min-[576px]:max-[767px]:-ml-5">
              {/* Doubled so Embla can loop with 4 cards in view (same as the story slider). */}
              {[...industries, ...industries].map((it, i) => {
                const Icon = ICONS[(i % industries.length) % ICONS.length];
                return (
                  <CarouselItem
                    key={i}
                    aria-hidden={i >= industries.length || undefined}
                    className="basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4"
                  >
                    <div className="fs-story-item gt-ind-item">
                      <div className="xb-item--img">
                        <Link className="img" href={it.href} tabIndex={-1}>
                          <img src={it.image} alt={it.alt || it.title} width={1200} height={896} loading="lazy" />
                        </Link>
                        <div className="logo gt-ind-badge">
                          <Icon aria-hidden="true" />
                          {it.title}
                        </div>
                      </div>
                      <div className="xb-item--holder">
                        <h3 className="xb-item--title border-effect-2">
                          <Link href={it.href}>{it.text}</Link>
                        </h3>
                        <Link className="xb-item--btn" href={it.href}>
                          {it.cta}
                          <div className="arrow">
                            <img src="/assets/img/icon/right-arrow01.svg" alt="" />
                            <img src="/assets/img/icon/right-arrow02.svg" alt="" />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </div>
        </Carousel>
        <div className="gt-eco-cta">
          <LinkButton href={c.ctaHref}>{c.ctaLabel}</LinkButton>
        </div>
      </div>
    </section>
  );
}
