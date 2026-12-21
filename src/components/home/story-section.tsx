"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

const stories = [
  { img: "img01.jpg", logo: "logo08.png", title: "Afriex partners with AI GreenTick to automate WhatsApp customer conversations.", cta: "Read afriex story" },
  { img: "img02.jpg", logo: "logo09.png", title: "Onboard switches to AI GreenTick for automated customer engagement.", cta: "Read onboard story" },
  { img: "img03.jpg", logo: "logo10.png", title: "Cellulant reduces manual support tasks by 60% with GreenTick.", cta: "Read cellulant story" },
  { img: "img04.jpg", logo: "logo11.png", title: "Kucoin Systems enhances customer retention with GreenTick.", cta: "Read kucoin story" },
  { img: "img05.jpg", logo: "logo12.png", title: "Growing companies scale WhatsApp sales campaigns with GreenTick", cta: "Read cellulant story" },
];

export function StorySection() {
  const [api, setApi] = React.useState<CarouselApi>();
  // Original Swiper: loop, autoplay every 6s, 4/3/2/1 slides per view.
  const [plugins] = React.useState(() => [Autoplay({ delay: 6000, stopOnInteraction: false })]);

  return (
    <section className="story border-btm pos-rel pt-125 pb-160 pb-xs-130">
      <div className="container mxw-1330">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start", duration: 25 }}
          plugins={plugins}
          className="fs-story-wrpper o-hidden pos-rel"
        >
          <div className="fs-story-top plr-20 ul_li_between mb-65">
            <div className="sec-title">
              <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                Real Results with AI GreenTick
              </h2>
            </div>
            <div className="fs-slider-btn">
              <Button
                variant="ghost"
                nativeButton={false}
                render={<div role="button" tabIndex={0} aria-label="Previous slide" />}
                className="swiper-button-prev p-0"
                onClick={() => api?.scrollPrev()}
              >
                <img src="/assets/img/icon/left-arrow.svg" alt="" />
              </Button>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<div role="button" tabIndex={0} aria-label="Next slide" />}
                className="swiper-button-next p-0"
                onClick={() => api?.scrollNext()}
              >
                <img src="/assets/img/icon/right-arrow03.svg" alt="" />
              </Button>
            </div>
          </div>
          <div className="fs-story-slider">
            <CarouselContent className="-ml-[30px] min-[576px]:max-[767px]:-ml-5">
              {/* Doubled like Swiper's loop clones so Embla can loop with 4 slides in view. */}
              {[...stories, ...stories].map((s, i) => (
                <CarouselItem
                  key={i}
                  className="basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4"
                >
                  <div className="fs-story-item">
                    <div className="xb-item--img">
                      <a className="img" href="#!">
                        <img src={`/assets/img/story/${s.img}`} alt={s.title} />
                      </a>
                      <div className="logo">
                        <img src={`/assets/img/story/${s.logo}`} alt="" />
                      </div>
                    </div>
                    <div className="xb-item--holder">
                      <h2 className="xb-item--title border-effect-2">
                        <a href="#!">{s.title}</a>
                      </h2>
                      <a className="xb-item--btn" href="#!">
                        {s.cta}
                        <div className="arrow">
                          <img src="/assets/img/icon/right-arrow01.svg" alt="" />
                          <img src="/assets/img/icon/right-arrow02.svg" alt="" />
                        </div>
                      </a>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
        </Carousel>
      </div>
      <div className="xb-dot-box">
        <span />
        <span />
      </div>
    </section>
  );
}
