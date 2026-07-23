import clsx from "clsx";
import FadeUp from "@/components/motion/FadeUp";

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  className,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <FadeUp className={clsx(align === "center" ? "text-center" : "text-left", className)}>
      {kicker && (
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{kicker}</span>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={clsx("mt-3 text-neutral-600 md:text-lg", align === "center" && "mx-auto max-w-3xl")}>
          {subtitle}
        </p>
      )}
    </FadeUp>
  );
}
