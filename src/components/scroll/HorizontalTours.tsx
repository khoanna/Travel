"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeUp from "@/components/motion/FadeUp";
import TourCard from "@/components/Card/Tour";
import { tourList } from "@/data";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";

/**
 * A drag/arrow tour carousel (Swiper). Replaces the earlier pinned horizontal
 * scroll: no scroll-hijacking, natural height (no dead space), clean on mobile.
 */
export default function HorizontalTours() {
  const swiperRef = useRef<SwiperClass | null>(null);

  return (
    <section className="bg-ivory py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            kicker="Tour packages"
            title="Journeys worth the flight"
            subtitle="Handpicked itineraries, each crafted around a different side of Vietnam."
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous tours"
              onClick={() => swiperRef.current?.slidePrev()}
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next tours"
              onClick={() => swiperRef.current?.slideNext()}
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <FadeUp className="mt-10">
        <Swiper
          modules={[A11y, Autoplay]}
          onSwiper={(s) => (swiperRef.current = s)}
          spaceBetween={24}
          slidesPerView={1.15}
          grabCursor
          autoplay={prefersReducedMotion() ? false : { delay: 4000, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2.15 },
            1024: { slidesPerView: 3.1 },
            1280: { slidesPerView: 3.4 },
          }}
          className="!px-6 !pb-2 md:!px-10"
        >
          {tourList.map((t) => (
            <SwiperSlide key={t.id} className="!h-auto">
              <TourCard tour={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </FadeUp>
    </section>
  );
}
