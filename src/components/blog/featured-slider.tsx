"use client";

import * as React from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Eyebrow } from "@/components/site/typography";
import { SiteImage } from "@/components/site/site-image";
import type { BlogPost } from "@/content/blog";
import { cn } from "@/lib/utils";

/** Full-width featured-post carousel on /blog. */
export function FeaturedSlider({ posts }: { posts: BlogPost[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [plugins] = React.useState(() => [Autoplay({ delay: 6000, stopOnInteraction: false })]);
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const sync = () => setSelected(api.selectedScrollSnap());
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} opts={{ loop: true }} plugins={plugins} className="overflow-hidden rounded-2xl">
      <CarouselContent className="ml-0">
        {posts.map((post, i) => (
          <CarouselItem key={post.title} className="pl-0">
            <article className="relative flex min-h-[460px] items-end lg:min-h-[600px]">
              <SiteImage src={post.image} alt="" fill priority={i === 0} sizes="(min-width: 1370px) 1330px, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgb(2_44_34/0.85)_100%)]" />
              <div className="relative flex max-w-[720px] flex-col items-start gap-4 p-6 pb-16 sm:p-12 sm:pb-16">
                <Eyebrow dark>{post.category}</Eyebrow>
                <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                  <Link href={post.href} className="hover:underline hover:underline-offset-4">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-white/80">{post.excerpt}</p>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="absolute right-6 bottom-6 flex items-center gap-4 sm:right-12">
        <div className="flex gap-2">
          {posts.map((p, i) => (
            <button
              key={p.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === selected}
              onClick={() => api?.scrollTo(i)}
              className={cn("h-2 rounded-full bg-white/50 transition-all", i === selected ? "w-6 bg-action" : "w-2")}
            />
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          {(["prev", "next"] as const).map((dir) => (
            <Button
              key={dir}
              variant="onDark"
              size="icon-lg"
              aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
              onClick={() => (dir === "prev" ? api?.scrollPrev() : api?.scrollNext())}
              className="rounded-full"
            >
              <i className={dir === "prev" ? "fa-regular fa-angle-left" : "fa-regular fa-angle-right"} aria-hidden />
            </Button>
          ))}
        </div>
      </div>
    </Carousel>
  );
}
