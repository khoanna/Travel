"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export default function ExploreStyles() {
    return (
        <section className="relative w-full bg-ivory py-14 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                {/* Section header */}
                <SectionHeading
                    kicker="Travel styles"
                    title="Explore Vietnam Your Way"
                    subtitle="Discover hidden gems for your next getaway"
                />

                <Stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {TILES.map((t) => (
                        <StaggerItem key={t.id}>
                            <StyleTile {...t} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}

/* ---------------- Tile ---------------- */
function StyleTile({ id, title }: { id: number; title: string }) {
    const src = `/Explore/${id}.webp`;
    return (
        <div
            className="h-18 cursor-pointer group relative block overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
            {/* image */}
            <div className="absolute inset-0">
                <Image
                    src={src}
                    alt={title}
                    fill
                    sizes="h-12"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/50 to-ink/40" />
            </div>

            <div className="relative z-10 flex items-center justify-center p-5">
                <div>
                    <h3 className="text-xl font-bold text-ivory drop-shadow">
                        {title}
                    </h3>
                </div>
            </div>

            {/* focus ring */}
            <span className="absolute inset-0 rounded-2xl ring-2 ring-gold/0 transition group-hover:ring-gold/30" />
        </div>
    );
}

/* ---------------- Data ---------------- */
const TILES = [
    { id: 1, title: "Honeymoon", href: "#" },
    { id: 2, title: "Family Holiday", href: "#" },
    { id: 3, title: "Sightseeing", href: "#" },
    { id: 4, title: "Beach Holiday", href: "#" },
] as const;
