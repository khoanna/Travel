"use client";

import { useEffect, useState } from "react";

/** Pure: fraction (0..1) of the page scrolled. Guards divide-by-zero. */
export function scrollFraction(scrollY: number, docHeight: number, viewport: number): number {
  const scrollable = docHeight - viewport;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / scrollable));
}

export default function ProgressRail() {
  const [frac, setFrac] = useState(0);

  useEffect(() => {
    const onScroll = () =>
      setFrac(
        scrollFraction(
          window.scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight,
        ),
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-2 top-20 bottom-4 z-40 hidden w-1 rounded-full bg-ink/10 md:block">
      <div
        className="w-full rounded-full bg-gradient-to-b from-gold to-forest origin-top"
        style={{ height: `${frac * 100}%` }}
      />
    </div>
  );
}
