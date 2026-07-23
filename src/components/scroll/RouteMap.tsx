"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STOPS = [
  { name: "Hanoi", note: "Old Quarter & street life", x: 210, y: 90 },
  { name: "Halong", note: "Limestone bay cruise", x: 250, y: 110 },
  { name: "Hoi An", note: "Lantern-lit ancient town", x: 235, y: 250 },
  { name: "Saigon", note: "Buzzing metropolis", x: 150, y: 430 },
  { name: "Mekong", note: "Floating delta life", x: 120, y: 470 },
];

// Flowing, hand-drawn feel instead of a straight zig-zag.
const PATH_D =
  "M210,90 C235,95 250,98 250,110 C250,155 222,200 235,250 C250,320 165,360 150,430 C144,450 130,460 120,470";

export default function RouteMap() {
  const root = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current!;
      const marker = markerRef.current!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      const placeMarker = (progress: number) => {
        const pt = path.getPointAtLength(len * progress);
        gsap.set(marker, { attr: { cx: pt.x, cy: pt.y } });
      };

      if (prefersReducedMotion()) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(".route-pin", { scale: 1, opacity: 1 });
        gsap.set(marker, { opacity: 0 }); // no traveling dot when motion is reduced
        return;
      }

      placeMarker(0);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=1600",
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(
        path,
        {
          strokeDashoffset: 0,
          ease: "none",
          onUpdate: function () {
            placeMarker(this.progress());
          },
        },
        0,
      );
      tl.from(".route-pin", { scale: 0, opacity: 0, stagger: 0.18, transformOrigin: "center" }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-screen items-center overflow-hidden bg-forest py-20 text-ivory">
      {/* soft radial glow behind the map for depth */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[80vh] w-[80vh] -translate-y-1/2 translate-x-1/4 rounded-full bg-[radial-gradient(circle,rgba(201,162,74,0.14),transparent_65%)]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            onDark
            kicker="Your journey"
            title="One country, coast to delta"
            subtitle="Hanoi to the Mekong — we thread the highlights into one seamless route, so the miles between feel effortless."
          />
          <ul className="mt-8 hidden space-y-2 md:block">
            {STOPS.map((s) => (
              <li key={s.name} className="flex items-baseline gap-3 text-sm">
                <span className="h-1.5 w-1.5 flex-none translate-y-1.5 rounded-full bg-gold" />
                <span className="font-semibold text-ivory">{s.name}</span>
                <span className="text-ivory/55">— {s.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <svg viewBox="0 0 360 540" className="h-[70vh] w-auto overflow-visible">
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e6c877" />
                <stop offset="1" stopColor="#c9a24a" />
              </linearGradient>
              <filter id="routeGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* faint dashed ghost of the full route */}
            <path
              d={PATH_D}
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="1 8"
              opacity="0.35"
            />
            {/* the animated, glowing route */}
            <path
              ref={pathRef}
              d={PATH_D}
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#routeGlow)"
            />
            {/* traveling light that rides the tip of the drawing line */}
            <circle ref={markerRef} r="5" fill="#fff6df" filter="url(#routeGlow)" />

            {STOPS.map((s) => {
              const flip = s.x > 245; // labels that would run off the right edge sit on the left
              return (
                <g key={s.name} className="route-pin" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                  {/* pulsing halo */}
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r="12"
                    fill="var(--color-gold)"
                    opacity="0.16"
                    className="motion-safe:animate-ping"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                  <circle cx={s.x} cy={s.y} r="10" fill="var(--color-gold)" opacity="0.14" />
                  {/* core pin */}
                  <circle cx={s.x} cy={s.y} r="6" fill="var(--color-ivory)" stroke="url(#routeGrad)" strokeWidth="2.5" filter="url(#routeGlow)" />
                  <text
                    x={flip ? s.x - 14 : s.x + 15}
                    y={s.y + 4}
                    textAnchor={flip ? "end" : "start"}
                    fill="var(--color-ivory)"
                    fontSize="14"
                    fontFamily="var(--font-display), serif"
                    style={{ filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.55))" }}
                  >
                    {s.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
