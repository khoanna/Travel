"use client";

import { motion } from "motion/react";
import { staggerParent, staggerChild, reducedVariants } from "@/lib/motion/variants";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

const staggerParentReduced = { hidden: {}, show: { transition: { staggerChildren: 0 } } };

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div
      className={className}
      variants={reduced ? staggerParentReduced : staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div className={className} variants={reduced ? reducedVariants : staggerChild}>
      {children}
    </motion.div>
  );
}
