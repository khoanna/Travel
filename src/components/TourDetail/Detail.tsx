"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
    MapPin,
    Clock,
    ChevronLeft,
    ChevronRight,
    CircleCheck,
    Plus,
    SendHorizontal,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import BookingModal from "../BookForm";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotionSafe";
import FadeUp from "@/components/motion/FadeUp";
import Button from "@/components/ui/Button";

type TourDetail = {
    id: number;
    img: string[];
    title: string;
    destination: string[];
    duration: number;
    type: string[];
    price: number;
    general: string;
    special: string[];
    details: { title: string; description: string }[];
    accommodation: string;
};

export default function TourDetail({ tour }: { tour: TourDetail }) {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <section className="w-full bg-ivory mt-24">
            <BookingModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                tour={tour.title}
            />

            {/* ── GALLERY ── */}
            <Gallery images={tour.img} />

            {/* ── HEADER ── */}
            <div className="mx-auto max-w-7xl px-6 pt-8 md:px-10">
                {/* Gold price pill */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-flex items-center rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-ink shadow-sm">
                        From US${tour.price}
                        <span className="ml-1 font-normal">/person</span>
                    </span>
                </div>

                <h1 className="font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
                    {tour.title}
                </h1>

                {/* Key-facts row */}
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                    <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-forest" />
                        <span className="font-semibold text-ink">{tour.duration} days</span>
                    </span>
                    <span className="h-1 w-1 rounded-full bg-ink/20" />
                    <span className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-forest" />
                        <span>{tour.destination.join(" › ")}</span>
                    </span>
                    <span className="h-1 w-1 rounded-full bg-ink/20" />
                    <span className="rounded-full border border-ink/15 px-3 py-0.5 text-xs font-semibold text-ink">
                        {tour.type[0]}
                    </span>
                </div>
            </div>

            {/* ── 2-COLUMN LAYOUT ── */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 md:px-10 lg:grid-cols-12">
                {/* LEFT: content */}
                <div className="lg:col-span-8">
                    {/* Overview */}
                    <FadeUp>
                        <SectionCard title="This Trip At a Glance">
                            <p className="leading-7 text-neutral-700">{tour.general}</p>
                        </SectionCard>
                    </FadeUp>

                    {/* Highlights */}
                    <FadeUp delay={0.05}>
                        <SectionCard title="What Makes This Trip Special">
                            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {tour.special.map((s, i) => (
                                    <li key={i} className="flex gap-3 text-neutral-700">
                                        <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                                        <span className="leading-7">{s}</span>
                                    </li>
                                ))}
                            </ul>
                        </SectionCard>
                    </FadeUp>

                    {/* Itinerary timeline */}
                    <FadeUp delay={0.1}>
                        <div className="mb-10 rounded-3xl bg-white p-4 ring-1 ring-ink/10 shadow-sm md:p-6">
                            <h3 className="mb-6 font-display text-2xl font-bold text-forest">Detailed Itinerary</h3>
                            <TimelineItinerary items={tour.details} />
                        </div>
                    </FadeUp>
                </div>

                {/* RIGHT: sticky panel */}
                <aside className="lg:col-span-4">
                    {/* Desktop sticky booking panel */}
                    <div className="lg:sticky lg:top-24 space-y-4">
                        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-widest text-gold">Starting from</p>
                            <div className="mt-1 font-display text-4xl font-bold text-ink">
                                US${tour.price}
                                <span className="text-base font-semibold text-neutral-500"> /person</span>
                            </div>
                            <ul className="mt-4 space-y-3 border-t border-ink/10 pt-4">
                                <li className="flex items-center gap-3">
                                    <Clock className="h-4 w-4 text-forest shrink-0" />
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">Duration</div>
                                        <div className="text-sm font-semibold text-ink">{tour.duration} Days</div>
                                    </div>
                                </li>
                                <li className="flex items-center gap-3">
                                    <MapPin className="h-4 w-4 text-forest shrink-0" />
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">Destinations</div>
                                        <div className="text-sm text-neutral-700">{tour.destination.join(", ")}</div>
                                    </div>
                                </li>
                            </ul>

                            <div className="mt-5">
                                <Button
                                    variant="gold"
                                    className="w-full justify-center"
                                    onClick={() => setModalOpen(true)}
                                >
                                    Send my inquiry <SendHorizontal className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Why travel with us */}
                        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
                            <h3 className="font-display text-lg font-bold text-ink text-center mb-4">
                                Why Travel With Us
                            </h3>
                            <ul className="space-y-3 text-sm text-neutral-700">
                                {[
                                    "All itineraries are hand-picked for you and by you",
                                    "Exceptional service from first contact to return",
                                    "Local price for a truly memorable trip",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                                            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3">
                                                <path d="M20 6 9 17l-5-5" />
                                            </svg>
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Mobile sticky bar */}
            <div className="fixed bottom-0 inset-x-0 z-40 bg-ivory border-t border-ink/10 p-4 lg:hidden">
                <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
                    <div>
                        <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">From</p>
                        <p className="font-display text-xl font-bold text-ink">US${tour.price}</p>
                    </div>
                    <Button
                        variant="gold"
                        onClick={() => setModalOpen(true)}
                        className="flex-1 justify-center"
                    >
                        Send my inquiry
                    </Button>
                </div>
            </div>

            {/* Bottom padding to clear mobile bar */}
            <div className="h-24 lg:hidden" />
        </section>
    );
}

/* ── Gallery ── */
function Gallery({ images }: { images: string[] }) {
    return (
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
            <div className="pointer-events-none absolute left-0 top-0 z-[5] h-full w-8 bg-gradient-to-r from-ivory to-transparent md:w-10" />
            <div className="pointer-events-none absolute right-0 top-0 z-[5] h-full w-8 bg-gradient-to-l from-ivory to-transparent md:w-10" />

            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
                centeredSlides
                loop
                grabCursor
                autoplay={prefersReducedMotion() ? false : { delay: 3500, disableOnInteraction: false }}
                speed={700}
                effect="coverflow"
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 140,
                    modifier: 1.1,
                    slideShadows: false,
                }}
                slidesPerView="auto"
                spaceBetween={18}
                navigation={{ nextEl: ".tourGallery-next", prevEl: ".tourGallery-prev" }}
                className="!pb-10"
            >
                {images.map((src, i) => (
                    <SwiperSlide key={i} className="!w-[78vw] md:!w-[46vw] lg:!w-[34vw]">
                        <div className="relative h-56 md:h-64 lg:h-80 overflow-hidden rounded-3xl ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                            <Image
                                src={src}
                                alt={`photo ${i + 1}`}
                                fill
                                sizes="(min-width:1024px) 34vw, (min-width:768px) 46vw, 78vw"
                                className="object-cover transition-transform duration-500 scale-[1.02]"
                                priority={i === 0}
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <button
                className="tourGallery-prev cursor-pointer absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-[10] rounded-full bg-ivory p-2 text-ink shadow hover:bg-neutral-100"
                aria-label="Previous"
            >
                <ChevronLeft className="h-5 w-5" />
            </button>
            <button
                className="tourGallery-next cursor-pointer absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-[10] rounded-full bg-ivory p-2 text-ink shadow hover:bg-neutral-100"
                aria-label="Next"
            >
                <ChevronRight className="h-5 w-5" />
            </button>
        </div>
    );
}

/* ── Section card wrapper ── */
function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="mb-8 rounded-3xl bg-white p-6 ring-1 ring-ink/10 shadow-sm">
            <h3 className="mb-4 font-display text-2xl font-bold text-forest">{title}</h3>
            {children}
        </div>
    );
}

/* ── Vertical timeline itinerary ── */
function TimelineItinerary({ items }: { items: { title: string; description: string }[] }) {
    return (
        <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-ink/10" />
            <div className="space-y-0">
                {items.map((it, idx) => (
                    <FadeUp key={idx} delay={idx * 0.04}>
                        <TimelineEntry index={idx} title={it.title} description={it.description} />
                    </FadeUp>
                ))}
            </div>
        </div>
    );
}

function TimelineEntry({
    index,
    title,
    description,
}: {
    index: number;
    title: string;
    description: string;
}) {
    const [open, setOpen] = useState(index === 0);
    const innerRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<string>(index === 0 ? "auto" : "0px");

    useEffect(() => {
        const node = innerRef.current;
        if (!node) return;
        if (open) {
            const full = node.scrollHeight + "px";
            setHeight(full);
            const t = setTimeout(() => setHeight("auto"), 300);
            return () => clearTimeout(t);
        } else {
            if (height === "auto") {
                const full = node.scrollHeight + "px";
                setHeight(full);
                requestAnimationFrame(() => setHeight("0px"));
            } else {
                setHeight("0px");
            }
        }
    }, [open]); // eslint-disable-line

    return (
        <div className="relative pl-14 pb-8 last:pb-0">
            {/* Day circle */}
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory text-xs font-bold shadow-sm ring-2 ring-ivory">
                {index + 1}
            </div>

            <button
                onClick={() => setOpen(v => !v)}
                className="flex w-full items-center justify-between gap-3 text-left"
            >
                <h4 className={`font-display text-lg font-semibold ${open ? "text-forest" : "text-ink"}`}>
                    Day {index + 1}: {title}
                </h4>
                <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-transform ${open ? "rotate-45" : ""}`}>
                    <Plus className="h-4 w-4" />
                </span>
            </button>

            <div
                className="overflow-hidden"
                style={{ height, transition: "height 300ms ease" }}
            >
                <div
                    ref={innerRef}
                    className={`pt-2 whitespace-pre-line leading-7 text-sm text-neutral-700 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
                >
                    {description}
                </div>
            </div>
        </div>
    );
}
