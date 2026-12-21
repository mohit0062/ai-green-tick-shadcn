"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export function Home2StoryCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [plugins] = React.useState(() => [Autoplay({ delay: 6000, stopOnInteraction: false })]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true, align: "start" }}
      plugins={plugins}
      className="fs-story-wrpper o-hidden pos-rel"
    >
      <div className="fs-story-top plr-20 ul_li_between mb-65">
        <div className="sec-title">
          {" "}
          <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
            Real Results with AI GreenTick
          </h2>{" "}
        </div>
        <div className="fs-slider-btn">
          <Button
            variant="ghost"
            nativeButton={false}
            render={<div role="button" tabIndex={0} aria-label="Previous slide" />}
            className="swiper-button-prev p-0"
            onClick={() => api?.scrollPrev()}
          >
            {" "}
            <img src="/assets/img/icon/left-arrow.svg" alt="" />{" "}
          </Button>
          <Button
            variant="ghost"
            nativeButton={false}
            render={<div role="button" tabIndex={0} aria-label="Next slide" />}
            className="swiper-button-next p-0"
            onClick={() => api?.scrollNext()}
          >
            {" "}
            <img src="/assets/img/icon/right-arrow03.svg" alt="" />{" "}
          </Button>{" "}
        </div>{" "}
      </div>
      <div className="fs-story-slider swiper-container">
        <CarouselContent className="-ml-[30px] min-[576px]:max-[767px]:-ml-5">
          <CarouselItem className="swiper-slide basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4">
            <div className="fs-story-item">
              <div className="xb-item--img">
                {" "}
                <a className="img" href="#!">
                  <img src="/assets/img/story/img01.jpg" alt="" />
                </a>
                <div className="logo">
                  {" "}
                  <img src="/assets/img/story/logo08.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div className="xb-item--holder">
                {" "}
                <h2 className="xb-item--title border-effect-2">
                  <a href="#!">Afriex partners with AI GreenTick to handle billing and payments.</a>
                </h2>{" "}
                <a className="xb-item--btn" href="#!">
                  {" "}
                  Read afriex story
                  <div className="arrow">
                    {" "}
                    <img src="/assets/img/icon/right-arrow01.svg" alt="" />{" "}
                    <img src="/assets/img/icon/right-arrow02.svg" alt="" />{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </CarouselItem>
          <CarouselItem className="swiper-slide basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4">
            <div className="fs-story-item">
              <div className="xb-item--img">
                {" "}
                <a className="img" href="#!">
                  <img src="/assets/img/story/img02.jpg" alt="" />
                </a>
                <div className="logo">
                  {" "}
                  <img src="/assets/img/story/logo09.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div className="xb-item--holder">
                {" "}
                <h2 className="xb-item--title border-effect-2">
                  <a href="#!">Onboard switches to AI GreenTick for automated subscription.</a>
                </h2>{" "}
                <a className="xb-item--btn" href="#!">
                  {" "}
                  Read onboard story
                  <div className="arrow">
                    {" "}
                    <img src="/assets/img/icon/right-arrow01.svg" alt="" />{" "}
                    <img src="/assets/img/icon/right-arrow02.svg" alt="" />{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </CarouselItem>
          <CarouselItem className="swiper-slide basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4">
            <div className="fs-story-item">
              <div className="xb-item--img">
                {" "}
                <a className="img" href="#!">
                  <img src="/assets/img/story/img03.jpg" alt="" />
                </a>
                <div className="logo">
                  {" "}
                  <img src="/assets/img/story/logo10.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div className="xb-item--holder">
                {" "}
                <h2 className="xb-item--title border-effect-2">
                  <a href="#!">Cellulant reduces manual support tasks by 60% with GreenTick.</a>
                </h2>{" "}
                <a className="xb-item--btn" href="#!">
                  {" "}
                  Read cellulant story
                  <div className="arrow">
                    {" "}
                    <img src="/assets/img/icon/right-arrow01.svg" alt="" />{" "}
                    <img src="/assets/img/icon/right-arrow02.svg" alt="" />{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </CarouselItem>
          <CarouselItem className="swiper-slide basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4">
            <div className="fs-story-item">
              <div className="xb-item--img">
                {" "}
                <a className="img" href="#!">
                  <img src="/assets/img/story/img04.jpg" alt="" />
                </a>
                <div className="logo">
                  {" "}
                  <img src="/assets/img/story/logo11.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div className="xb-item--holder">
                {" "}
                <h2 className="xb-item--title border-effect-2">
                  <a href="#!">Kucoin Systems enhances customer retention with GreenTick.</a>
                </h2>{" "}
                <a className="xb-item--btn" href="#!">
                  {" "}
                  Read kucoin story
                  <div className="arrow">
                    {" "}
                    <img src="/assets/img/icon/right-arrow01.svg" alt="" />{" "}
                    <img src="/assets/img/icon/right-arrow02.svg" alt="" />{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </CarouselItem>
          <CarouselItem className="swiper-slide basis-full pl-[30px] min-[576px]:basis-1/2 min-[576px]:max-[767px]:pl-5 min-[768px]:basis-1/3 min-[1200px]:basis-1/4">
            <div className="fs-story-item">
              <div className="xb-item--img">
                {" "}
                <a className="img" href="#!">
                  <img src="/assets/img/story/img05.jpg" alt="" />
                </a>
                <div className="logo">
                  {" "}
                  <img src="/assets/img/story/logo12.png" alt="" />{" "}
                </div>{" "}
              </div>
              <div className="xb-item--holder">
                {" "}
                <h2 className="xb-item--title border-effect-2">
                  <a href="#!">Growing companies scale WhatsApp sales campaigns with GreenTick</a>
                </h2>{" "}
                <a className="xb-item--btn" href="#!">
                  {" "}
                  Read cellulant story
                  <div className="arrow">
                    {" "}
                    <img src="/assets/img/icon/right-arrow01.svg" alt="" />{" "}
                    <img src="/assets/img/icon/right-arrow02.svg" alt="" />{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </CarouselItem>{" "}
        </CarouselContent>{" "}
      </div>{" "}
    </Carousel>
  );
}
