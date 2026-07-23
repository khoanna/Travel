"use client";

import { useRef } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { prefersReducedMotion, useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";
import SectionHeading from "@/components/ui/SectionHeading";
import TourCard from "@/components/Card/Tour";
import { tourList } from "@/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HorizontalTours() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();

  useGSAP(
    () => {
      // Only pin + scrub the horizontal scroll on real desktop viewports.
      // Mobile/tablet get a natural native swipe (see overflow classes below).
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (prefersReducedMotion()) return;
        const el = track.current!;
        const distance = el.scrollWidth - el.clientWidth;
        if (distance <= 0) return;
        gsap.to(el, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root },
  );

  // Desktop pins and fills the viewport; mobile/reduced is a compact native swipe.
  const pinnedLayout = !reduced;

  return (
    <section ref={root} className={clsx("relative bg-ivory", pinnedLayout && "md:overflow-hidden")}>
      <div
        className={clsx(
          "flex flex-col py-16",
          pinnedLayout && "md:min-h-[100svh] md:justify-center md:py-0",
        )}
      >
        {/* Heading + hint share the pinned frame, staying visible while cards glide */}
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 md:flex-row md:items-end md:justify-between md:px-10">
          <SectionHeading
            align="left"
            kicker="Tour packages"
            title="Journeys worth the flight"
            subtitle="Handpicked itineraries, each crafted around a different side of Vietnam."
          />
          <div className="hidden items-center gap-2 pb-2 text-sm font-semibold text-forest/70 md:flex">
            <span>Scroll to explore</span>
            <ArrowRight className="h-4 w-4 motion-safe:animate-[nudge_1.4s_ease-in-out_infinite]" />
          </div>
        </div>

        <div
          ref={track}
          className={clsx(
            "mt-10 flex gap-6 px-6 md:px-10 [&>*]:w-[80vw] sm:[&>*]:w-[360px] [&>*]:flex-none",
            // Native horizontal scroll whenever the GSAP pin is not driving it.
            reduced ? "overflow-x-auto" : "max-md:overflow-x-auto",
          )}
        >
          {tourList.map((t) => (
            <TourCard key={t.id} tour={t} />
          ))}
          {/* trailing spacer so the last card can clear the right edge under scrub */}
          <div aria-hidden className="hidden !w-[10vw] flex-none md:block" />
        </div>
      </div>

      <style>{`@keyframes nudge {0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}`}</style>
    </section>
  );
}
