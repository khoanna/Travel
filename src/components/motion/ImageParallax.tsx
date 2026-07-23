"use client";

import { useRef } from "react";
import clsx from "clsx";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

/**
 * Scroll-linked vertical parallax for an image layer.
 *
 * The moving layer is `absolute inset-0` (real, full size) and scaled up a
 * touch so the vertical drift never exposes an edge gap. Because a `transform`
 * establishes the containing block for `position:absolute` children, the inner
 * layer MUST have real dimensions — hence `inset-0` rather than a bare wrapper
 * (a zero-height wrapper collapses `fill` images to nothing).
 *
 * Pass a `fill` <Image> as the child. Put captions/overlays OUTSIDE this
 * component so they don't drift with the image.
 */
export default function ImageParallax({
  children,
  className,
  distance = 40,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={clsx("overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y, scale: 1.15 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
