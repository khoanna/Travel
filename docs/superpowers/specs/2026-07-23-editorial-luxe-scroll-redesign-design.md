# Velogo Travel — Editorial Luxe Scroll Redesign

**Date:** 2026-07-23
**Status:** Approved design (pre-implementation)
**Scope:** Whole-site visual + layout redesign with balanced scroll storytelling.

## 1. Goal & Context

Velogo Travel is an **ads landing site** for Vietnam / Indochina tours, with an
audience that skews toward older, higher-spend travelers (family, honeymoon,
senior). Traffic arrives from paid ads, so **conversion** is the priority. The
current site is a plain stacked layout with a blue/pink accent scheme and no
motion.

This redesign gives the whole site a single premium design language
("Editorial Luxe") and a **balanced** scroll-storytelling layer that funnels
every page toward the primary conversion action.

**Primary conversion action:** the enquiry — the `BookForm` "Send my inquiry"
modal (free quotation in 2 hrs) and the `/tailor` tailor-made request.

**Branding:** unify on **"Velogo Travel"** (logo + metadata); retire the
"SeniWorld" name.

## 2. Design Direction — Editorial Luxe

Calm, refined "boutique tour operator" aesthetic.

### Palette (tokens)
| Token | Hex | Use |
|---|---|---|
| Forest | `#0F3D2E` | primary dark, sections, primary buttons |
| Jade | `#16513C` | gradients, hover |
| Sage | `#2F6D5B` | secondary accents |
| Gold | `#C9A24A` | money CTA, price pills, kickers, progress rail |
| Ivory | `#F5EFE2` | warm page canvas |
| Ink | `#14261D` | body text on light |

This **replaces the existing blue + pink** accent scheme entirely (blue nav
links, pink form focus rings, red section pills).

### Typography
- **Display / headings:** Fraunces (serif) via `next/font/google`.
- **Body / UI:** Inter (already in project).
- Uppercase letter-spaced **kickers** in gold.

### Core components
- **Buttons:** forest primary, **gold accent for the "Get free quote" CTA**, ghost secondary — all pill-shaped.
- **Tour card:** image with **gold price pill**, uppercase kicker (duration · style), serif title, route meta. The site-wide workhorse.

## 3. Motion Intensity — Balanced Storytelling

- Momentum smooth-scroll + tasteful fade/slide reveals + hero parallax + slim progress rail **everywhere**.
- **2–3 signature pinned/scrubbed moments** only; scroll-jacking used sparingly and always escapable.
- **Never traps the scroll**; `prefers-reduced-motion` fully supported with static fallbacks.

## 4. Engine — Hybrid Stack

- **Lenis** — site-wide momentum smooth-scroll, wired into the ScrollTrigger update loop; disabled under reduced-motion.
- **GSAP ScrollTrigger** (+ `@gsap/react` `useGSAP`) — the signature pinned / horizontal / scrub moments; `useGSAP` auto-cleans triggers.
- **Framer Motion / Motion v12** — declarative `whileInView` reveals and variants for everyday sections.

Rationale: each tool does what it is best at. ScrollSmoother (paid) is not used.

## 5. Site-wide Systems

1. **Lenis smooth-scroll** provider mounted in `layout.tsx`.
2. **Slim gold progress rail** on the right edge (4px, fills gold→green with scroll); native scrollbar hidden. Custom scrollbar styling as fallback.
3. **Adaptive navbar** — transparent over hero → condenses to solid ivory + shadow on scroll. Existing mega-menu + mobile drawer kept, restyled to tokens. Persistent gold "Get free quote" CTA.
4. **Reveal primitives** (reused everywhere): `FadeUp`, `Stagger`, `ImageParallax`, `RevealText`, each with reduced-motion fallback.
5. **Footer** restyled to forest/ivory: newsletter, WhatsApp/Facebook connect, sitemap, trust badges. Same links, new skin.

## 6. Page Scroll Stories

### 6.1 Home (`/`) — flagship
Top → bottom (★ = signature moment):
1. **Cinematic hero** ★ — full-bleed image/footage, line-by-line serif reveal, dual CTA, background parallax, scroll cue.
2. **Trust strip** — "500+ journeys · Local team · Free quote in 2 hrs · No hidden fees" (FadeUp).
3. **Why travel with us** — 4 pillars, gold-ringed icons, staggered reveal.
4. **Animated Vietnam route map** ★ — pinned section; SVG route draws Hanoi → Halong → Hoi An → Saigon → Mekong with popping city pins. Reduced-motion: static finished map.
5. **Top tour packages** ★ — horizontal-scroll gallery driven by vertical scroll; premium cards link to detail pages.
6. **Explore by travel style** — editorial grid, hover zoom + reveal.
7. **Experiences** — large parallax images, captions sliding in.
8. **Reviews / feedback wall** — Swiper feedback + trust pillars.
9. **Conversion CTA band** ★ — forest section, gold "Ready to craft your Vietnam journey?" → gold "Get free quote" opens BookForm.
10. **Footer.**

### 6.2 Tour list (`/tour`)
- Editorial hero band (serif title + intro over image).
- **Sticky filter bar** (duration, style/type, destination, price), condenses on scroll.
- Responsive grid of tour cards, `FadeUp`-staggered; hover zoom + lift.
- Styled empty/loading states. Closes with gold CTA band.

### 6.3 Tour detail (`/tour/[id]`) — highest-value page
- **Hero gallery** — Swiper of tour images, gold price pill, key facts (days / route / type).
- **Sticky booking sidebar** (desktop) with price + "Send my inquiry" → BookForm; mobile sticky bottom bar.
- **Day-by-day itinerary** as a vertical timeline; each day `FadeUp`s on scroll (no pinning).
- Highlights (`special[]`) as check-marked cards; accommodation; destinations.
- Quote button always within reach.

### 6.4 Tailor-made (`/tailor`) — primary conversion
- Aspirational hero ("Design your own Vietnam").
- Guided, sectioned enquiry form (BookForm fields, restyled, calm progressive steps) with reassurance copy.
- Trust + testimonials beneath.

### 6.5 Short-trip (`/short-trip/[id]`)
- Same detail template, lighter: city hero, curated short experiences, enquiry CTA.

### 6.6 BookForm modal
- Restyled to Editorial Luxe: forest header, gold submit, ivory fields (retire pink/blue). **Submission logic unchanged** — still POSTs to the Google Sheet Apps Script endpoint (`NEXT_PUBLIC_SHEET_WEBAPP_URL`).

## 7. Code Architecture

**Dependencies to add:** `gsap`, `@gsap/react`, `motion`, `lenis`. Fonts:
add **Fraunces** via `next/font/google`, keep **Inter**.

**Structure:**
- `src/app/globals.css` — Editorial Luxe tokens as CSS variables / `@theme`; remove obsolete blue/pink styles and Swiper z-index hacks that no longer apply.
- `src/components/motion/` — `SmoothScroll` (Lenis provider), `ProgressRail`, `FadeUp`, `Stagger`, `ImageParallax`, `RevealText`, `useReducedMotionSafe`.
- `src/components/scroll/` — `RouteMap` (pinned SVG draw), `HorizontalTours` (pin + horizontal), `HeroParallax`.
- Existing `Home/*`, `Navbar`, `Footer`, `Card/Tour`, `TourDetail/Detail`, `BookForm` refactored in place to consume tokens + primitives.
- Page files (`page.tsx`, `tour/*`, `tailor`, `short-trip`) recomposed to the new stories.
- Motion components are `"use client"`; static content stays server components where possible.

## 8. Accessibility & Performance

- Global `prefers-reduced-motion` gate: Lenis off, ScrollTriggers resolve to static end-states, reveals become instant. Every signature moment has a defined static fallback.
- Animate only `transform` / `opacity`; avoid animating layout properties.
- Lazy-mount heavy scroll sections; `useGSAP` for automatic ScrollTrigger cleanup.
- Preserve keyboard focus, alt text, semantic landmarks, and existing nav/menu keyboard behavior.

## 9. Verification

- `npm run build` and `npm run lint` pass clean.
- Manual pass on the running dev server at desktop + mobile widths.
- Dedicated reduced-motion pass confirming no scroll traps and correct static fallbacks.

## 10. Out of Scope (YAGNI)

- No backend / CMS changes; tour data stays in `src/data/index.ts`.
- No change to the enquiry submission pipeline (Google Sheet endpoint).
- No new pages or routes beyond restyling existing ones.
- ScrollSmoother (paid GSAP plugin) not used.
