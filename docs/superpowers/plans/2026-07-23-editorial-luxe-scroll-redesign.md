# Editorial Luxe Scroll Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the entire Velogo Travel site into a premium "Editorial Luxe" design system with balanced, accessible scroll storytelling.

**Architecture:** Add a hybrid motion engine — Lenis (smooth scroll) + GSAP ScrollTrigger (signature pinned/horizontal moments) + Framer Motion / Motion v12 (declarative `whileInView` reveals). Introduce design tokens in `globals.css`, a set of reusable motion primitives under `src/components/motion/`, heavy signature components under `src/components/scroll/`, then refactor every existing page/section to consume the tokens and primitives. All motion is gated behind `prefers-reduced-motion`.

**Tech Stack:** Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, TypeScript, GSAP + `@gsap/react`, Motion v12, Lenis, Swiper (existing), `next/font/google` (Fraunces + Inter).

---

## Conventions For This Plan

**No unit-test runner exists in this project.** The scripts are only `dev`/`build`/`start`/`lint`. This is a visual redesign, so the standard per-task check is:

```bash
npx tsc --noEmit && npm run lint
```

…plus a **manual dev-server check** (`npm run dev`, open `http://localhost:3000`) described per task. A full `npm run build` is run at the phase boundaries and at the end. Where a task has real, testable logic (the reduced-motion hook, the progress-rail math), the plan adds a **lightweight Node assertion script** run with `node --experimental-strip-types` (Node ≥ 22 ships with the project) — no test framework needed.

**Design token cheat-sheet** (used by every restyle task — defined for real in Task 2):

| Purpose | Old (remove) | New Tailwind utility |
|---|---|---|
| Primary dark / sections | `blue-600`, `neutral-900` | `bg-forest` `text-forest` (`#0F3D2E`) |
| Accent / money CTA / pills | `pink-*`, `red-400`, `blue-600` | `bg-gold` `text-gold` (`#C9A24A`) |
| Page canvas | `white`, `neutral-50`, `#F3F3F3` | `bg-ivory` (`#F5EFE2`) |
| Body text on light | `neutral-800` | `text-ink` (`#14261D`) |
| Focus ring | `ring-pink-100`/`focus:border-pink-300` | `focus:ring-gold/30 focus:border-gold` |
| Display headings | default sans | `font-display` (Fraunces) |

**Commit style:** small, frequent commits on branch `redesign/editorial-luxe-scroll` (already created). End each commit message with:
`Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>`

---

## File Structure

**New files:**
- `src/lib/motion/useReducedMotionSafe.ts` — SSR-safe reduced-motion hook.
- `src/lib/motion/variants.ts` — shared Framer variants (fadeUp, stagger, etc.).
- `src/components/motion/SmoothScroll.tsx` — Lenis provider + GSAP ScrollTrigger bridge.
- `src/components/motion/ProgressRail.tsx` — slim gold reading-progress rail.
- `src/components/motion/FadeUp.tsx` — declarative fade/slide-up reveal.
- `src/components/motion/Stagger.tsx` — staggered children reveal.
- `src/components/motion/ImageParallax.tsx` — scroll-linked image parallax.
- `src/components/motion/RevealText.tsx` — line-by-line heading reveal.
- `src/components/scroll/HeroParallax.tsx` — homepage cinematic hero.
- `src/components/scroll/RouteMap.tsx` — pinned SVG Vietnam route draw.
- `src/components/scroll/HorizontalTours.tsx` — pin + horizontal tour gallery.
- `src/components/ui/Button.tsx` — token button (primary/gold/ghost).
- `src/components/ui/SectionHeading.tsx` — kicker + serif heading block.

**Modified files:**
- `src/app/globals.css` — tokens, font wiring, hidden native scrollbar, remove obsolete styles.
- `src/app/layout.tsx` — Fraunces font, mount `SmoothScroll` + `ProgressRail`, metadata.
- `src/components/Navbar.tsx`, `src/components/Footer.tsx` — restyle to tokens.
- `src/components/Card/Tour.tsx` — restyle to Editorial Luxe card.
- `src/components/BookForm.tsx` — restyle (logic unchanged).
- `src/components/Home/*.tsx` — restyle + wrap in primitives; wire signature components.
- `src/app/page.tsx` — recompose homepage story order.
- `src/app/tour/page.tsx`, `src/app/tour/[id]/page.tsx`, `src/app/tailor/page.tsx`, `src/app/short-trip/[id]/page.tsx`, `src/components/TourDetail/Detail.tsx` — restyle + light scroll treatment.

---

## Phase 0 — Foundation

### Task 1: Install dependencies

**Files:**
- Modify: `package.json` (via npm)

- [ ] **Step 1: Install motion libraries**

Run:
```bash
npm install gsap @gsap/react motion lenis
```
Expected: added to `dependencies`, no peer-dependency errors that block install.

- [ ] **Step 2: Verify versions resolved**

Run:
```bash
node -e "console.log(['gsap','@gsap/react','motion','lenis'].map(p=>p+': '+require(p+'/package.json').version).join('\n'))"
```
Expected: prints a version for each (gsap ≥ 3.12, motion ≥ 12, lenis ≥ 1.1).

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add gsap, @gsap/react, motion, lenis

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 2: Design tokens + fonts in globals.css

**Files:**
- Modify: `src/app/globals.css` (full rewrite)
- Modify: `src/app/layout.tsx:1-15` (add Fraunces)

- [ ] **Step 1: Rewrite `globals.css` with tokens**

Replace the entire contents of `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme inline {
  /* Editorial Luxe palette */
  --color-forest: #0f3d2e;
  --color-jade: #16513c;
  --color-sage: #2f6d5b;
  --color-gold: #c9a24a;
  --color-ivory: #f5efe2;
  --color-ink: #14261d;
  --color-background: #f5efe2;

  /* Fonts (wired from next/font in layout.tsx) */
  --font-sans: var(--font-inter);
  --font-display: var(--font-fraunces);
}

:root {
  --background: #f5efe2;
  --foreground: #14261d;
}

html {
  scrollbar-width: none; /* Firefox: hide native, we render ProgressRail */
}
html::-webkit-scrollbar {
  width: 0;
  background: transparent;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), system-ui, sans-serif;
}

h1, h2, h3, .font-display {
  font-family: var(--font-display), Georgia, serif;
}

/* Lenis smooth-scroll required styles */
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: hidden; }

/* Respect reduced motion: neutralize Lenis if forced */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

/* Keep Swiper below modals */
[class*="swiper"] { z-index: 1; }
.swiper-button-next, .swiper-button-prev, .swiper-pagination { z-index: 10; }
```

Note: the previous file's `!important` z-index hacks and the dark-mode `--foreground` block are intentionally dropped — the new palette is light-only and the modal uses a portal with its own high z-index.

- [ ] **Step 2: Add Fraunces to `layout.tsx`**

In `src/app/layout.tsx`, replace the font import block (lines 1-15) so both fonts load:

```tsx
import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Velogo Travel — Vietnam Beyond the Guidebooks",
  description: "Curated, personal journeys through Vietnam and Indochina.",
};
```

Then update the `<body>` className to include both variables (line ~25):

```tsx
      <body className={`${inter.variable} ${fraunces.variable} bg-ivory text-ink antialiased`}>
```

- [ ] **Step 3: Verify types + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 4: Manual check**

Run `npm run dev`, open `http://localhost:3000`. Expected: page background is warm ivory, headings render in a serif face, native scrollbar hidden. (Layout may look rough — that's fine, restyles come later.)

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: add Editorial Luxe tokens and Fraunces/Inter fonts

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Phase 1 — Motion Primitives

### Task 3: Reduced-motion hook (with real assertions)

**Files:**
- Create: `src/lib/motion/useReducedMotionSafe.ts`
- Test: `src/lib/motion/useReducedMotionSafe.test.ts`

- [ ] **Step 1: Write the failing assertion test**

Create `src/lib/motion/useReducedMotionSafe.test.ts`:

```ts
import assert from "node:assert";
import { prefersReducedMotion } from "./useReducedMotionSafe.ts";

// In a non-DOM (Node) environment, must default to false, never throw.
assert.strictEqual(prefersReducedMotion(), false, "should be false when window is undefined");
console.log("ok: prefersReducedMotion SSR-safe");
```

- [ ] **Step 2: Run it to verify failure**

Run: `node --experimental-strip-types src/lib/motion/useReducedMotionSafe.test.ts`
Expected: FAIL — cannot find module `./useReducedMotionSafe.ts`.

- [ ] **Step 3: Implement the hook + helper**

Create `src/lib/motion/useReducedMotionSafe.ts`:

```ts
"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Pure, SSR-safe check usable outside React. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

/** React hook: reactive to the media query, false during SSR. */
export function useReducedMotionSafe(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --experimental-strip-types src/lib/motion/useReducedMotionSafe.test.ts`
Expected: prints `ok: prefersReducedMotion SSR-safe`.

- [ ] **Step 5: Typecheck + lint, then commit**

Run: `npx tsc --noEmit && npm run lint`
```bash
git add src/lib/motion/useReducedMotionSafe.ts src/lib/motion/useReducedMotionSafe.test.ts
git commit -m "feat: add SSR-safe reduced-motion hook

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 4: Shared Framer variants

**Files:**
- Create: `src/lib/motion/variants.ts`

- [ ] **Step 1: Create the variants module**

Create `src/lib/motion/variants.ts`:

```ts
import type { Variants } from "motion/react";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// Reduced-motion: no movement, instant.
export const reducedVariants: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0, transition: { duration: 0 } },
};
```

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/lib/motion/variants.ts
git commit -m "feat: add shared Framer motion variants

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 5: FadeUp + Stagger primitives

**Files:**
- Create: `src/components/motion/FadeUp.tsx`
- Create: `src/components/motion/Stagger.tsx`

- [ ] **Step 1: Create `FadeUp.tsx`**

```tsx
"use client";

import { motion } from "motion/react";
import { fadeUp, reducedVariants } from "@/lib/motion/variants";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

export default function FadeUp({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof motion;
}) {
  const reduced = useReducedMotionSafe();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      variants={reduced ? reducedVariants : fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: reduced ? 0 : delay }}
    >
      {children}
    </MotionTag>
  );
}
```

- [ ] **Step 2: Create `Stagger.tsx`**

```tsx
"use client";

import { motion } from "motion/react";
import { staggerParent, staggerChild, reducedVariants } from "@/lib/motion/variants";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={staggerParent}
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
```

- [ ] **Step 3: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/FadeUp.tsx src/components/motion/Stagger.tsx
git commit -m "feat: add FadeUp and Stagger reveal primitives

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 6: ImageParallax + RevealText primitives

**Files:**
- Create: `src/components/motion/ImageParallax.tsx`
- Create: `src/components/motion/RevealText.tsx`

- [ ] **Step 1: Create `ImageParallax.tsx`**

```tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/motion/useReducedMotionSafe";

export default function ImageParallax({
  children,
  className,
  distance = 60,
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
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div style={reduced ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Create `RevealText.tsx`** (line-by-line heading reveal; splits on `\n`)

```tsx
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
```

- [ ] **Step 3: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/ImageParallax.tsx src/components/motion/RevealText.tsx
git commit -m "feat: add ImageParallax and RevealText primitives

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 7: SmoothScroll provider (Lenis + GSAP bridge)

**Files:**
- Create: `src/components/motion/SmoothScroll.tsx`

- [ ] **Step 1: Create `SmoothScroll.tsx`**

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return; // no smooth scroll under reduced motion

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors. (If GSAP's ESM types complain about the plugin path, the import `gsap/ScrollTrigger` is correct for v3.12+.)

- [ ] **Step 3: Commit**

```bash
git add src/components/motion/SmoothScroll.tsx
git commit -m "feat: add Lenis SmoothScroll provider bridged to GSAP ScrollTrigger

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 8: ProgressRail (with real math assertion)

**Files:**
- Create: `src/components/motion/ProgressRail.tsx`
- Test: `src/components/motion/progress.test.ts`

- [ ] **Step 1: Write the failing math test**

Create `src/components/motion/progress.test.ts`:

```ts
import assert from "node:assert";
import { scrollFraction } from "./ProgressRail.tsx";

assert.strictEqual(scrollFraction(0, 1000, 500), 0, "top → 0");
assert.strictEqual(scrollFraction(500, 1000, 500), 1, "bottom → 1");
assert.strictEqual(scrollFraction(250, 1000, 500), 0.5, "middle → 0.5");
assert.strictEqual(scrollFraction(0, 500, 500), 0, "no scrollable height → 0 (no divide-by-zero)");
console.log("ok: scrollFraction");
```

- [ ] **Step 2: Run to verify failure**

Run: `node --experimental-strip-types src/components/motion/progress.test.ts`
Expected: FAIL — module/export not found.

- [ ] **Step 3: Implement `ProgressRail.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --experimental-strip-types src/components/motion/progress.test.ts`
Expected: prints `ok: scrollFraction`.

- [ ] **Step 5: Typecheck + lint, then commit**

Run: `npx tsc --noEmit && npm run lint`
```bash
git add src/components/motion/ProgressRail.tsx src/components/motion/progress.test.ts
git commit -m "feat: add gold ProgressRail with tested scroll math

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 9: Mount SmoothScroll + ProgressRail globally

**Files:**
- Modify: `src/app/layout.tsx` (body render)

- [ ] **Step 1: Wrap the app**

In `src/app/layout.tsx`, add imports at top:

```tsx
import SmoothScroll from "@/components/motion/SmoothScroll";
import ProgressRail from "@/components/motion/ProgressRail";
```

Change the body children so the tree is:

```tsx
      <body className={`${inter.variable} ${fraunces.variable} bg-ivory text-ink antialiased`}>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <ProgressRail />
      </body>
```

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`. Expected: scrolling has momentum (smooth), and a thin gold→green rail appears on the right as you scroll. Toggle OS "reduce motion" and reload → momentum disabled, page still scrolls normally.

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: mount SmoothScroll and ProgressRail globally

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

- [ ] **Step 5: Phase build gate**

Run: `npm run build`
Expected: build succeeds.

---

## Phase 2 — Shared UI Components

### Task 10: Button + SectionHeading UI atoms

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/SectionHeading.tsx`

- [ ] **Step 1: Create `Button.tsx`**

```tsx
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
```

- [ ] **Step 2: Create `SectionHeading.tsx`**

```tsx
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
```

- [ ] **Step 3: Typecheck + lint, then commit**

Run: `npx tsc --noEmit && npm run lint`
```bash
git add src/components/ui/Button.tsx src/components/ui/SectionHeading.tsx
git commit -m "feat: add Button and SectionHeading UI atoms

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 11: Restyle Navbar

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: Make the header adaptive (transparent → solid)**

At the top of the `Navbar` component body, add scroll state:

```tsx
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
```

Replace the `<header>` className (line 64) with:

```tsx
    <header className={clsx(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-ivory/95 backdrop-blur border-b border-ink/10 shadow-sm" : "bg-transparent",
    )}>
```

Add `import clsx from "clsx";` at the top of the file.

- [ ] **Step 2: Swap accent colors to tokens**

Apply the cheat-sheet across this file:
- Active/hover link color `text-blue-600` → `text-gold`; underline `bg-blue-600` → `bg-gold`.
- Default link color: when `!scrolled` use `text-ivory`, when `scrolled` use `text-ink`. Implement by computing `const linkColor = scrolled ? "text-ink" : "text-ivory";` and applying to the nav button base and logo wrapper.
- The "Tailor My Trip" CTA (lines 120-126): change to the gold quote CTA:

```tsx
          <Link
            href="/tailor"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2 font-semibold text-ink shadow-sm transition-all duration-300 hover:brightness-105 md:inline-flex"
          >
            Get free quote
            <SlidersHorizontal className="h-4 w-4" />
          </Link>
```

- Mega panel (line 165) and mobile drawer accents (`blue-*`, `pink-*` if any) → `text-forest` / `hover:text-gold` / `bg-forest`. Mobile CTA (line 311) `bg-blue-600` → `bg-forest text-ivory`.

- [ ] **Step 3: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 4: Manual check**

Run `npm run dev`. Expected: nav is transparent with ivory text at the top of the homepage, condenses to solid ivory with ink text + shadow after scrolling 40px. Mega-menu and mobile drawer open, styled in forest/gold.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx
git commit -m "feat: adaptive Editorial Luxe navbar

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 12: Restyle Footer

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Read the file, then restyle to tokens**

Read `src/components/Footer.tsx` fully. Apply: root background `bg-forest text-ivory`; links `text-ivory/80 hover:text-gold`; section headings `font-display text-gold`; any dividers `border-ivory/15`; social icons keep brand colors. Preserve all existing links, hrefs, and structure — only skin changes.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, scroll to footer. Expected: forest background, ivory text, gold hovers, all links intact.

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "feat: restyle footer to forest/ivory

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 13: Restyle Tour card

**Files:**
- Modify: `src/components/Card/Tour.tsx`

- [ ] **Step 1: Read then restyle to the Editorial Luxe card**

Read `src/components/Card/Tour.tsx` fully. Restyle so each card has:
- Rounded `rounded-2xl` container, `bg-white`, `shadow-[0_10px_30px_rgba(15,61,46,0.14)]`, hover lift `hover:-translate-y-1` + image `group-hover:scale-105` (transition on transform only).
- **Gold price pill** over the image bottom-left: `bg-gold text-ink text-xs font-extrabold rounded-full px-3 py-1` reading `from $${price}`.
- Uppercase gold kicker `text-[10px] tracking-[0.14em] text-gold` = `${duration} days · ${type[0]}`.
- Serif title `font-display text-ink`.
- Route meta `text-sm text-neutral-500` joining `destination` with ` › `.
- Any `blue-*`/`red-*`/`pink-*` classes removed.

Keep the component's props/data shape and its `Link` to the detail page unchanged.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, view homepage tour section. Expected: cards show gold price pill, serif title, hover lift/zoom; links still navigate to `/tour/[id]`.

- [ ] **Step 4: Commit**

```bash
git add src/components/Card/Tour.tsx
git commit -m "feat: Editorial Luxe tour card

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 14: Restyle BookForm modal (logic unchanged)

**Files:**
- Modify: `src/components/BookForm.tsx`

- [ ] **Step 1: Swap skin only**

In `src/components/BookForm.tsx`, do NOT touch `handleSubmit`, the endpoint, portal, or state. Restyle:
- Header (line 129): `bg-gradient-to-t from-white via-white to-pink-50` → `bg-forest`; title `text-neutral-900` → `text-ivory`; subtitle `text-neutral-500` → `text-ivory/80`; close button `text-neutral-500 hover:bg-neutral-100` → `text-ivory/80 hover:bg-white/10`.
- `SectionTitle` badge (line 326): `bg-pink-100 text-pink-700 ring-pink-200` → `bg-gold/20 text-forest ring-gold/40`.
- All input/select/textarea focus rings: `focus:border-pink-300 focus:ring-pink-100` → `focus:border-gold focus:ring-gold/30` (3 occurrences: `Input`, `Select`, `Textarea`).
- Required asterisk `text-pink-600` → `text-gold`.
- Submit button (line 294): `bg-blue-600 hover:bg-blue-700` → `bg-gold text-ink hover:brightness-105`.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, open the form (via any "Get free quote"/"Send inquiry" button once wired, or temporarily render it). Expected: forest header, gold submit, gold focus rings. Submitting still calls the same endpoint (network tab shows POST to the Sheet URL; no logic change).

- [ ] **Step 4: Commit**

```bash
git add src/components/BookForm.tsx
git commit -m "feat: restyle BookForm to Editorial Luxe (logic unchanged)

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Phase 3 — Signature Scroll Components

### Task 15: RouteMap (pinned SVG draw)

**Files:**
- Create: `src/components/scroll/RouteMap.tsx`

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STOPS = [
  { name: "Hanoi", x: 210, y: 90 },
  { name: "Halong", x: 250, y: 110 },
  { name: "Hoi An", x: 235, y: 250 },
  { name: "Saigon", x: 150, y: 430 },
  { name: "Mekong", x: 120, y: 470 },
];

// A simple north→south path through the stops.
const PATH_D = "M210,90 L250,110 L235,250 L150,430 L120,470";

export default function RouteMap() {
  const root = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      if (prefersReducedMotion()) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(".route-pin", { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=1400",
          pin: true,
          scrub: 1,
        },
      });
      tl.to(path, { strokeDashoffset: 0, ease: "none" });
      tl.from(".route-pin", { scale: 0, opacity: 0, stagger: 0.15, transformOrigin: "center" }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-screen items-center bg-forest py-20 text-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            kicker="Your journey"
            title="One country, coast to delta"
            subtitle="Hanoi to the Mekong — we thread the highlights into one seamless route."
          />
        </div>
        <div className="flex justify-center">
          <svg viewBox="0 0 360 540" className="h-[70vh] w-auto">
            <path d={PATH_D} fill="none" stroke="#c9a24a" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
            <path ref={pathRef} d={PATH_D} fill="none" stroke="#c9a24a" strokeWidth="3" strokeLinecap="round" />
            {STOPS.map((s) => (
              <g key={s.name} className="route-pin">
                <circle cx={s.x} cy={s.y} r="7" fill="#f5efe2" stroke="#c9a24a" strokeWidth="2" />
                <text x={s.x + 14} y={s.y + 4} fill="#f5efe2" fontSize="14" fontFamily="serif">{s.name}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
```

Note: coordinates are schematic (not a geographic map). Adjust `STOPS`/`PATH_D` later if a real map SVG is added; the animation logic is unaffected.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/scroll/RouteMap.tsx
git commit -m "feat: pinned Vietnam route-map scroll component

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 16: HorizontalTours (pin + horizontal scroll)

**Files:**
- Create: `src/components/scroll/HorizontalTours.tsx`

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";
import TourCard from "@/components/Card/Tour";
import { tourList } from "@/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HorizontalTours() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return; // fall back to native horizontal scroll
      const el = track.current!;
      const distance = el.scrollWidth - window.innerWidth;
      if (distance <= 0) return;
      gsap.to(el, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ivory py-20">
      <div
        ref={track}
        className="flex gap-6 px-6 md:px-10 [&>*]:w-[80vw] sm:[&>*]:w-[380px] [&>*]:flex-none max-md:overflow-x-auto"
      >
        {tourList.map((t) => (
          <TourCard key={t.id} tour={t} />
        ))}
      </div>
    </section>
  );
}
```

Note: `TourCard`'s prop name must match its definition (Task 13 keeps the existing prop). If `TourCard` takes a different prop shape, adapt the JSX to it — do not change the card's API.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/scroll/HorizontalTours.tsx
git commit -m "feat: horizontal-scroll tour gallery component

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 17: HeroParallax (cinematic homepage hero)

**Files:**
- Create: `src/components/scroll/HeroParallax.tsx`

- [ ] **Step 1: Create the component**

```tsx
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/60" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-10">
        <span className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">Indochina · Curated</span>
        <h1 className="font-display text-4xl font-bold leading-tight text-ivory md:text-6xl">
          <RevealText text={"Vietnam,\nbeyond the guidebooks"} />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ivory/90">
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
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/scroll/HeroParallax.tsx
git commit -m "feat: cinematic parallax homepage hero

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Phase 4 — Homepage Assembly

### Task 18: Restyle Home sections (Feature, Explore, Experiences, WhyTravelWithUs)

**Files:**
- Modify: `src/components/Home/Feature.tsx`
- Modify: `src/components/Home/Explore.tsx`
- Modify: `src/components/Home/Experiences.tsx`
- Modify: `src/components/Home/WhyTravelWithUs.tsx`

- [ ] **Step 1: Restyle each to tokens + primitives**

For each file, read it fully, then:
- Replace the section-header markup with `<SectionHeading kicker=… title=… subtitle=… />` (import from `@/components/ui/SectionHeading`), removing the old `bg-white/red-400/blue-200` pill badges.
- Backgrounds: `#F3F3F3`/`neutral-50` → `bg-ivory`; keep image-backed sections but swap overlays to `from-ink/… to-ivory/…`.
- Wrap card/tile grids in `<Stagger>` and each item in `<StaggerItem>` (import from `@/components/motion/Stagger`).
- In `Feature.tsx`, icon badge `bg-blue-50 ring-blue-100` → `bg-gold/15 ring-gold/30`, icon color to `text-forest`.
- In `Experiences.tsx`, wrap each large image in `<ImageParallax>` (import from `@/components/motion/ImageParallax`).
- Remove all `blue-*`/`red-*`/`pink-*` utility classes.

Keep data arrays, links, and Swiper usage intact.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`. Expected: each section uses ivory/forest/gold, headings serif with gold kickers, cards stagger-reveal on scroll, Experiences images parallax.

- [ ] **Step 4: Commit**

```bash
git add src/components/Home/Feature.tsx src/components/Home/Explore.tsx src/components/Home/Experiences.tsx src/components/Home/WhyTravelWithUs.tsx
git commit -m "feat: restyle home sections to tokens + reveal primitives

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 19: Trust strip + Conversion CTA band

**Files:**
- Create: `src/components/Home/TrustStrip.tsx`
- Create: `src/components/Home/ConversionCTA.tsx`

- [ ] **Step 1: Create `TrustStrip.tsx`**

```tsx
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
```

- [ ] **Step 2: Create `ConversionCTA.tsx`** (opens the BookForm modal)

```tsx
"use client";

import { useState } from "react";
import BookingModal from "@/components/BookForm";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/motion/FadeUp";

export default function ConversionCTA() {
  const [open, setOpen] = useState(false);
  return (
    <section className="bg-forest py-24 text-center text-ivory">
      <FadeUp className="mx-auto max-w-3xl px-6">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Start today</span>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">
          Ready to craft your Vietnam journey?
        </h2>
        <p className="mt-4 text-ivory/80">
          Tell us your dates and dreams — we&rsquo;ll send a personal quote within 2 hours, no obligation.
        </p>
        <div className="mt-8 flex justify-center">
          <Button variant="gold" onClick={() => setOpen(true)}>Get free quote →</Button>
        </div>
      </FadeUp>
      <BookingModal open={open} onClose={() => setOpen(false)} tour="Homepage — general inquiry" />
    </section>
  );
}
```

- [ ] **Step 3: Typecheck + lint, then commit**

Run: `npx tsc --noEmit && npm run lint`
```bash
git add src/components/Home/TrustStrip.tsx src/components/Home/ConversionCTA.tsx
git commit -m "feat: add trust strip and conversion CTA band

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 20: Recompose the homepage

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Rewrite `page.tsx` to the approved story order**

```tsx
import HeroParallax from "@/components/scroll/HeroParallax";
import TrustStrip from "@/components/Home/TrustStrip";
import WhyTravelWithUs from "@/components/Home/WhyTravelWithUs";
import RouteMap from "@/components/scroll/RouteMap";
import HorizontalTours from "@/components/scroll/HorizontalTours";
import ExploreStyles from "@/components/Home/Explore";
import ExperiencesShowcase from "@/components/Home/Experiences";
import FeaturesSection from "@/components/Home/Feature";
import ConversionCTA from "@/components/Home/ConversionCTA";

export default function Home() {
  return (
    <>
      <HeroParallax />
      <TrustStrip />
      <FeaturesSection />
      <RouteMap />
      <HorizontalTours />
      <ExploreStyles />
      <ExperiencesShowcase />
      <WhyTravelWithUs />
      <ConversionCTA />
    </>
  );
}
```

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check (the big one)**

Run `npm run dev`, scroll the full homepage top→bottom. Expected: parallax hero with line reveal → trust strip → 4 pillars → **route map pins and pins-draw as you scroll** → **tours scroll horizontally while section is pinned** → explore grid → experiences parallax → reviews → gold CTA opens the forest BookForm. Then toggle OS reduce-motion and reload: no pinning/scroll-jacking, route map shows finished, tours are a normal horizontal scroll, everything still reachable.

- [ ] **Step 4: Commit + phase build gate**

```bash
git add src/app/page.tsx
git commit -m "feat: recompose homepage into scroll story

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
npm run build
```
Expected: build succeeds.

---

## Phase 5 — Inner Pages

### Task 21: Tour list page (`/tour`)

**Files:**
- Modify: `src/app/tour/page.tsx`

- [ ] **Step 1: Read then restyle**

Read `src/app/tour/page.tsx`. Apply:
- Editorial hero band at top: forest/ivory, `<SectionHeading>` with kicker "Tour packages", title "Vietnam, your way".
- Section background `bg-ivory`.
- Ensure the grid renders the restyled `TourCard`s; wrap the grid in `<Stagger>`/`<StaggerItem>` for reveal.
- If a filter bar exists, restyle it to tokens and make it `sticky top-16 z-30 bg-ivory/95 backdrop-blur`; if none exists, leave data flow untouched (do not add new filtering logic — out of scope).
- Append `<ConversionCTA />` before the footer area.
- Remove `blue-*`/`red-*`/`pink-*` classes.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, open `/tour`. Expected: ivory editorial layout, staggered cards, sticky bar (if present), gold CTA at the end; cards link to detail pages.

- [ ] **Step 4: Commit**

```bash
git add src/app/tour/page.tsx
git commit -m "feat: restyle tour list page

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 22: Tour detail page (`/tour/[id]` + Detail.tsx)

**Files:**
- Modify: `src/app/tour/[id]/page.tsx`
- Modify: `src/components/TourDetail/Detail.tsx`

- [ ] **Step 1: Read both, then restyle Detail.tsx**

Read `src/components/TourDetail/Detail.tsx` and `src/app/tour/[id]/page.tsx`. Apply:
- **Hero gallery:** keep the Swiper of `img[]`; add gold price pill + key facts row (days / route via `destination.join(" › ")` / `type[0]`) styled to tokens.
- **Sticky booking sidebar (desktop):** a `lg:sticky lg:top-24` panel with price and a "Send my inquiry" button that opens `BookingModal` (`tour={title}`). On mobile, render a `fixed bottom-0 inset-x-0 z-40 bg-ivory border-t` bar with the same button.
- **Itinerary:** render `details[]` as a vertical timeline; wrap each entry in `<FadeUp>` so it reveals on scroll (no pinning).
- **Highlights:** render `special[]` as check-marked cards (gold check icon).
- Backgrounds ivory; headings serif; remove `blue-*`/`pink-*`/`red-*`.
- Keep all data access and the modal wiring intact.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, open `/tour/1`. Expected: gallery with gold price pill, sticky inquiry sidebar (desktop) / bottom bar (mobile) opening the forest BookForm prefilled with the tour name, itinerary revealing day-by-day, highlights as check cards.

- [ ] **Step 4: Commit**

```bash
git add src/app/tour/[id]/page.tsx src/components/TourDetail/Detail.tsx
git commit -m "feat: restyle tour detail with sticky inquiry + timeline

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 23: Tailor page (`/tailor`)

**Files:**
- Modify: `src/app/tailor/page.tsx`

- [ ] **Step 1: Read then restyle**

Read `src/app/tailor/page.tsx`. Apply:
- Aspirational hero: forest/ivory, `<SectionHeading>` kicker "Tailor-made", title "Design your own Vietnam", subtitle about a free 2-hour quote, no obligation.
- Restyle the enquiry form fields to tokens (gold focus rings, forest labels) — reuse the same field styling pattern as BookForm. If the page already renders `BookForm`/its fields, restyle in place; do not change submission logic or the endpoint.
- Add a trust/testimonials block below (reuse `TrustStrip`).
- Remove `blue-*`/`pink-*`/`red-*` classes.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, open `/tailor`. Expected: aspirational hero, token-styled guided form, trust block; submission behavior unchanged.

- [ ] **Step 4: Commit**

```bash
git add src/app/tailor/page.tsx
git commit -m "feat: restyle tailor-made page

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 24: Short-trip page (`/short-trip/[id]`)

**Files:**
- Modify: `src/app/short-trip/[id]/page.tsx`

- [ ] **Step 1: Read then restyle**

Read `src/app/short-trip/[id]/page.tsx`. Apply the same detail-template skin as Task 22 but lighter: city hero (ivory/forest, serif title from the route param), a curated list/grid of short experiences styled to tokens with `<FadeUp>` reveals, and a `<ConversionCTA />` at the end. Keep routing/data logic (the `slugify`/param handling) unchanged. Remove `blue-*`/`pink-*`/`red-*`.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 3: Manual check**

Run `npm run dev`, open `/short-trip/ha-noi`. Expected: ivory city hero, revealed experience cards, gold CTA; the page still resolves the city from the param.

- [ ] **Step 4: Commit**

```bash
git add src/app/short-trip/[id]/page.tsx
git commit -m "feat: restyle short-trip page

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Phase 6 — Final Verification

### Task 25: Full-site verification pass

**Files:** none (verification only)

- [ ] **Step 1: Clean typecheck, lint, build**

Run:
```bash
npx tsc --noEmit && npm run lint && npm run build
```
Expected: all pass with no errors.

- [ ] **Step 2: Run the logic tests**

Run:
```bash
node --experimental-strip-types src/lib/motion/useReducedMotionSafe.test.ts
node --experimental-strip-types src/components/motion/progress.test.ts
```
Expected: both print `ok:` lines.

- [ ] **Step 3: Manual desktop pass**

Run `npm run dev`. Walk every route: `/`, `/tour`, `/tour/1`, `/tailor`, `/short-trip/ha-noi`. Confirm: consistent ivory/forest/gold + serif headings, gold progress rail, smooth scroll, signature moments (route map, horizontal tours) work, every "Get free quote"/"Send inquiry" opens the forest BookForm and POSTs to the Sheet endpoint. No console errors; no leaked/duplicated pinned sections when navigating between pages.

- [ ] **Step 4: Manual mobile + reduced-motion pass**

In devtools responsive mode (~390px): nav drawer works, horizontal tours are swipeable, sticky inquiry bottom bar shows on detail pages. Then enable OS "reduce motion" and reload `/`: no scroll-jacking/pinning, route map shows finished state, all content reachable, page scrolls normally.

- [ ] **Step 5: Final commit (if any fixes were needed)**

```bash
git add -A
git commit -m "chore: final verification fixes for Editorial Luxe redesign

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Self-Review Notes (author)

- **Spec coverage:** tokens/fonts (Task 2) ✓; motion intensity + reduced-motion (Tasks 3,7,9, every signature task) ✓; hybrid engine (Tasks 1,7) ✓; progress rail (Task 8) ✓; adaptive navbar (Task 11) ✓; footer (Task 12) ✓; reveal primitives (Tasks 5,6) ✓; tour card (Task 13) ✓; BookForm restyle (Task 14) ✓; homepage story incl. 3 signature moments (Tasks 15-20) ✓; tour list (21) ✓; tour detail sticky+timeline (22) ✓; tailor (23) ✓; short-trip (24) ✓; verification incl. reduced-motion (25) ✓.
- **Prop-name consistency:** `TourCard` is consumed in Tasks 16 & 21 using its existing prop shape (verified during Task 13); if that prop differs, adapt call sites, never the card API.
- **No new backend/routes** — matches spec §10 out-of-scope.
