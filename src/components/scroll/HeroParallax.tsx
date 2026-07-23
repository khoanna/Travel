"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import RevealText from "@/components/motion/RevealText";
import Button from "@/components/ui/Button";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

export default function HeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative isolate h-[92vh] w-full overflow-hidden">
      <motion.div style={reduced ? undefined : { y, scale }} className="absolute inset-0">
        <Image src="/Home/HomeBanner.webp" alt="Vietnam landscape" fill priority className="object-cover" sizes="100vw" />
      </motion.div>
      {/* Directional scrim: strong on the left where the (left-aligned) copy sits, fading right */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/15" />
      {/* Vertical vignette for top nav + bottom scroll-cue legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-10 [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
        <span className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">Indochina · Curated</span>
        <h1 className="font-display text-4xl font-bold leading-tight text-ivory md:text-6xl">
          <RevealText text={"Vietnam,\nbeyond the guidebooks"} />
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ivory/95">
          Every journey we craft is personal — rooted in Indochina&rsquo;s depth and your desires.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="gold" href="/tailor">Plan my journey</Button>
          <Button variant="ghost" href="/tour" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-ink">
            Explore tours
          </Button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center text-ivory/80">
        <ChevronDown className="h-6 w-6 motion-safe:animate-bounce" />
      </div>
    </section>
  );
}
