'use client'

import TourCard from '@/components/Card/Tour'
import SectionHeading from '@/components/ui/SectionHeading'
import ConversionCTA from '@/components/Home/ConversionCTA'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import FadeUp from '@/components/motion/FadeUp'
import { TourDetail, tourList } from '@/data'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import React from 'react'

const cityIndex = [
    { params: "/short-trip/ha-noi",       start: 6,  end: 12, city: "Hanoi",        subtitle: "Thousand years of history, street food at every corner, and lakes that hold the city's soul." },
    { params: "/short-trip/ho-chi-minh",  start: 12, end: 18, city: "Ho Chi Minh City", subtitle: "A city that never sleeps — vibrant markets, iconic landmarks, and a pulse that energises every traveller." },
    { params: "/short-trip/hoi-an",       start: 18, end: 21, city: "Hoi An",         subtitle: "Lantern-lit ancient streets, tailor shops and riverside cafés — UNESCO charm at its most intimate." },
    { params: "/short-trip/mekong-delta", start: 21, end: 24, city: "Mekong Delta",   subtitle: "Float through emerald waterways, visit floating markets, and taste the slow rhythm of southern rural life." },
    { params: "/short-trip/da-nang",      start: 24, end: 30, city: "Da Nang",        subtitle: "Golden beaches, marble mountains, and a vibrant culinary scene right at the heart of Central Vietnam." },
    { params: "/short-trip/sapa",         start: 30, end: 36, city: "Sapa",           subtitle: "Terraced rice fields cascading into mist — trekking, ethnic culture, and breathtaking highland scenery." },
    { params: "/short-trip/ninh-binh",    start: 36, end: 42, city: "Ninh Binh",      subtitle: "Ancient pagodas, limestone karsts, and tranquil rivers — Halong Bay on land, minus the crowds." },
]

const ShortTripPage = () => {
    const path = usePathname();
    const cityEntry = cityIndex.find(i => i.params === path)
    const listTour = tourList.slice(cityEntry?.start, cityEntry?.end)

    const city = cityEntry?.city ?? 'Vietnam'
    const subtitle = cityEntry?.subtitle ?? 'Curated short trips crafted by local experts.'

    return (
        <div className="bg-ivory">
            {/* ── City Hero ── */}
            <section className="relative isolate h-[60vh] md:h-[70vh] w-full overflow-hidden bg-forest">
                <Image
                    src="/Tour/0.jpg"
                    alt={`${city} short trips`}
                    fill
                    priority
                    className="object-cover object-center opacity-40"
                    sizes="100vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-forest/80" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                    <FadeUp>
                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Short trips · {city}</span>
                        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ivory md:text-6xl">
                            {city}
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-ivory/80 md:text-lg">
                            {subtitle}
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* ── Tour Grid ── */}
            <div className="mx-auto max-w-7xl px-6 lg:px-16 py-20">
                {listTour.length > 0 ? (
                    <Stagger className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {listTour.map((tour: TourDetail, i) => (
                            <StaggerItem key={tour.id ?? i}>
                                <TourCard tour={tour} />
                            </StaggerItem>
                        ))}
                    </Stagger>
                ) : (
                    <FadeUp className="py-16 text-center">
                        <p className="text-neutral-500">No tours found for this destination yet. Check back soon.</p>
                    </FadeUp>
                )}
            </div>

            {/* ── Conversion CTA ── */}
            <ConversionCTA />
        </div>
    )
}

export default ShortTripPage
