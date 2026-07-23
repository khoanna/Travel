"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STOPS = [
  { name: "Hanoi", x: 210, y: 90 },
  { name: "Halong", x: 250, y: 110 },
  { name: "Hoi An", x: 235, y: 250 },
  { name: "Saigon", x: 150, y: 430 },
  { name: "Mekong", x: 120, y: 470 },
];

const PATH_D = "M210,90 L250,110 L235,250 L150,430 L120,470";

export default function RouteMap() {
  const root = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      if (prefersReducedMotion()) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(".route-pin", { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=1400",
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(path, { strokeDashoffset: 0, ease: "none" });
      tl.from(".route-pin", { scale: 0, opacity: 0, stagger: 0.15, transformOrigin: "center" }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-screen items-center bg-forest py-20 text-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            kicker="Your journey"
            title="One country, coast to delta"
            subtitle="Hanoi to the Mekong — we thread the highlights into one seamless route."
          />
        </div>
        <div className="flex justify-center">
          <svg viewBox="0 0 360 540" className="h-[70vh] w-auto">
            <path d={PATH_D} fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
            <path ref={pathRef} d={PATH_D} fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeLinecap="round" />
            {STOPS.map((s) => (
              <g key={s.name} className="route-pin">
                <circle cx={s.x} cy={s.y} r="7" fill="var(--color-ivory)" stroke="var(--color-gold)" strokeWidth="2" />
                <text x={s.x + 14} y={s.y + 4} fill="var(--color-ivory)" fontSize="14" fontFamily="serif">{s.name}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
