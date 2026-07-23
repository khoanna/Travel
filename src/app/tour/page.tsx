'use client'

import TourCard from '@/components/Card/Tour'
import SectionHeading from '@/components/ui/SectionHeading'
import ConversionCTA from '@/components/Home/ConversionCTA'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { tourList, TourDetail } from '@/data'
import Image from 'next/image'

const listTour = tourList.slice(0, 6)

const TourListPage = () => {
    return (
        <div className="bg-ivory">
            {/* ── Editorial Hero Band ── */}
            <section className="relative isolate h-[60vh] md:h-[70vh] w-full overflow-hidden bg-forest">
                <Image
                    src="/Tour/0.jpg"
                    alt="Vietnam tour packages"
                    fill
                    priority
                    className="object-cover object-center opacity-40"
                    sizes="100vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest/60 via-forest/40 to-forest/80" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                    <SectionHeading
                        kicker="Tour packages"
                        title="Vietnam, your way"
                        subtitle="From misty northern highlands to sun-kissed southern shores — explore handpicked itineraries crafted by local experts who know every hidden corner."
                        className="[&_h2]:text-ivory [&_span]:text-gold [&_p]:text-ivory/80"
                    />
                </div>
            </section>

            {/* ── Tour Grid ── */}
            <div className="mx-auto max-w-7xl px-6 lg:px-16 py-20">
                <Stagger className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {listTour.map((tour: TourDetail, i) => (
                        <StaggerItem key={tour.id ?? i}>
                            <TourCard tour={tour} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>

            {/* ── Conversion CTA ── */}
            <ConversionCTA />
        </div>
    )
}

export default TourListPage
