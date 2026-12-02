"use client";

import { MapPin, Soup, Flag, Gem } from "lucide-react";
import clsx from "clsx";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * FeaturesSection
 * - Responsive 1/2/4‑column grid
 * - Token-aligned icon badge, clean typography
 * - Subtle hover lift + ring
 * - Accessible and configurable via props
 */
export default function FeaturesSection({
  items = DEFAULT_ITEMS,
  className,
}: {
  items?: FeatureItem[];
  className?: string;
}) {
  return (
    <section className={clsx("mx-auto bg-ivory w-full px-6 md:px-10 py-16 md:py-24", className)}>
      <SectionHeading
        kicker="Why choose us"
        title="Travel smarter with Vimogo Travel"
        subtitle="Experiences crafted for those who want more than just a tour — they want a story."
      />
      <Stagger className="mt-14 grid grid-cols-1 gap-x-16 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <StaggerItem key={it.title}>
            <article className="group relative flex flex-col items-center text-center">
              {/* Icon badge */}
              <span className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gold/15 ring-1 ring-inset ring-gold/30 transition-transform duration-300 group-hover:scale-[1.03]">
                {it.icon}
              </span>

              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-ink">
                {it.title}
              </h3>

              <p className="mt-3 max-w-[32ch] text-base leading-7 text-neutral-600 md:max-w-[36ch]">
                {it.description}
              </p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export type FeatureItem = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

export const DEFAULT_ITEMS: FeatureItem[] = [
  {
    title: "Authentic Local Experiences",
    description:
      "At Vimogo Travel, we bring you closer to the soul of Indochina – experiences that only locals can share with you.",
    icon: <Soup className="h-10 w-10 text-forest" />,
  },
  {
    title: "Stress‑Free, Flexible Travel",
    description:
      "Your journey is fully customizable and stress‑free, so you can explore without a worry in the world.",
    icon: <MapPin className="h-10 w-10 text-forest" />,
  },
  {
    title: "Expert Support, Anytime You Need It",
    description:
      "We're here for you 24/7. Whether it's last‑minute advice or local insights, we've got you covered at every step.",
    icon: <Flag className="h-10 w-10 text-forest" />,
  },
  {
    title: "Best Value with Honest Pricing",
    description:
      "Fair pricing, no hidden fees, and no middleman. What you see is what you get — guaranteed.",
    icon: <Gem className="h-10 w-10 text-forest" />,
  },
];
