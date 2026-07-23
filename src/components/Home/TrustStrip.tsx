"use client";

import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const ITEMS = ["500+ journeys crafted", "Local expert team", "Free quote in 2 hrs", "No hidden fees"];

export default function TrustStrip() {
  return (
    <section className="border-y border-ink/10 bg-ivory py-6">
      <Stagger className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 text-sm font-semibold text-forest">
        {ITEMS.map((t) => (
          <StaggerItem key={t}>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {t}
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
