"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

export default function RevealText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotionSafe();
  const lines = text.split("\n");
  return (
    <span className={className} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            aria-hidden
            initial={reduced ? { y: 0 } : { y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
