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

type Industry = {
  title: string;
  text: string;
  href: string;
  img: string;
  icon: LucideIcon;
  cta: string;
};

/*
 * Section 08 — Industry solutions, laid out like the "Real Results" story slider.
 * Professional Services has no page yet, so it links to the Industries section.
 */
const INDUSTRY_ALT: Record<string, string> = {
  "ind-ecommerce.webp": "Online clothing-brand owner packing a customer order",
  "ind-education.webp": "Admissions counsellor talking with a student and her father",
  "ind-services.webp": "Salon owner booking an appointment over the phone",
  "ind-restaurant.webp": "Café owner handing a takeaway order to a delivery rider",
  "ind-healthcare.webp": "Clinic receptionist confirming a patient appointment on the phone",
  "ind-agency.webp": "Small agency team collaborating at a shared desk",
};

const industries: Industry[] = [
  {
    title: "E-commerce & Retail",
    text: "Share product updates, promote new collections and manage customer enquiries throughout the buying journey.",
    href: "/ecommerce",
    img: "ind-ecommerce.webp",
    icon: ShoppingBag,
    cta: "Explore e-commerce",
  },
  {
    title: "Education & EdTech",
    text: "Respond to course enquiries, share programme information and communicate with prospective students.",
    href: "/education",
    img: "ind-education.webp",
    icon: GraduationCap,
    cta: "Explore education",
  },
  {
    title: "Professional Services",
    text: "Capture enquiries, share service information and manage conversations with prospective and existing clients.",
    href: "/#industries",
    img: "ind-services.webp",
    icon: Briefcase,
    cta: "Explore services",
  },
  {
    title: "Restaurants & Hospitality",
    text: "Communicate menus, offers, booking information and customer updates through WhatsApp.",
    href: "/restaurants",
    img: "ind-restaurant.webp",
    icon: UtensilsCrossed,
    cta: "Explore restaurants",
  },
  {
    title: "Healthcare",
    text: "Manage appointment enquiries and communicate relevant clinic information through appropriate messaging workflows.",
    href: "/healthcare",
    img: "ind-healthcare.webp",
    icon: HeartPulse,
    cta: "Explore healthcare",
  },
  {
    title: "Marketing Agencies",
    text: "Manage WhatsApp communication and campaign workflows for your clients through a centralised platform.",
    href: "/agencies",
    img: "ind-agency.webp",
    icon: Megaphone,
    cta: "Explore agencies",
  },
];

export function IndustrySection() {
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
              <p className="gt-eco-eyebrow">Built for your business</p>
              <h2 className="title">Different Businesses. Different Conversations. One Platform.</h2>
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
                const Icon = it.icon;
                return (
                  <CarouselItem
                    key={i}
                    aria-hidden={i >= industries.length || undefined}
                    className="basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4"
                  >
                    <div className="fs-story-item gt-ind-item">
                      <div className="xb-item--img">
                        <Link className="img" href={it.href} tabIndex={-1}>
                          <img src={`/assets/img/products/${it.img}`} alt={INDUSTRY_ALT[it.img] ?? it.title} width={1200} height={896} loading="lazy" />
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
          <LinkButton href="/ecommerce">Explore Industry Solutions</LinkButton>
        </div>
      </div>
    </section>
  );
}
