"use client";

import { useRef } from "react";
import clsx from "clsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";
import TourCard from "@/components/Card/Tour";
import { tourList } from "@/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HorizontalTours() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = track.current!;
      const distance = el.scrollWidth - window.innerWidth;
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
    },
    { scope: root },
  );

  return (
    <section ref={root} className={clsx("relative bg-ivory py-20", !reduced && "overflow-hidden")}>
      <div
        ref={track}
        className={clsx(
          "flex gap-6 px-6 md:px-10 [&>*]:w-[80vw] sm:[&>*]:w-[380px] [&>*]:flex-none",
          // Reduced-motion (and always on mobile): the GSAP pin/translate is skipped,
          // so make the rail natively scrollable to keep every card reachable.
          reduced ? "overflow-x-auto" : "max-md:overflow-x-auto",
        )}
      >
        {tourList.map((t) => (
          <TourCard key={t.id} tour={t} />
        ))}
      </div>
    </section>
  );
}
