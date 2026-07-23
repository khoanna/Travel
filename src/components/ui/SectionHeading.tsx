import clsx from "clsx";
import FadeUp from "@/components/motion/FadeUp";

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  onDark = false,
  className,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  /** Set on dark (forest/image) backgrounds so the copy stays legible. */
  onDark?: boolean;
  className?: string;
}) {
  return (
    <FadeUp className={clsx(align === "center" ? "text-center" : "text-left", className)}>
      {kicker && (
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{kicker}</span>
      )}
      <h2
        className={clsx(
          "mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl",
          onDark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "mt-3 md:text-lg",
            onDark ? "text-ivory/80" : "text-neutral-600",
            align === "center" && "mx-auto max-w-3xl",
          )}
        >
          {subtitle}
        </p>
      )}
    </FadeUp>
  );
}
