import Link from "next/link";
import clsx from "clsx";

type Variant = "primary" | "gold" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer";
const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-jade",
  gold: "bg-gold text-ink hover:brightness-105 shadow-sm",
  ghost: "border border-forest text-forest hover:bg-forest hover:text-ivory",
};

export default function Button({
  variant = "primary",
  href,
  className,
  children,
  ...props
}: {
  variant?: Variant;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = clsx(base, variants[variant], className);
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}
