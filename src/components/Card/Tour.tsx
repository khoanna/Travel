import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TourDetail } from "@/data";

export default function TourCard({ tour }: { tour: TourDetail }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(15,61,46,0.14)] transition hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden">
        <Image
          src={tour.img[0]}
          alt={tour.title}
          width={900}
          height={700}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          priority={false}
        />

        {/* Gold price pill bottom-left */}
        <span className="absolute bottom-4 left-4 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow">
          from ${tour.price}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Gold kicker */}
        <p className="text-[10px] tracking-[0.14em] text-gold uppercase font-semibold">
          {tour.duration} days · {tour.type[0]}
        </p>

        {/* Serif title */}
        <h3 className="mt-2 line-clamp-2 font-display text-lg font-semibold text-ink h-[3.5rem]">
          {tour.title}
        </h3>

        {/* Route meta */}
        <p className="mt-1 line-clamp-1 text-sm text-neutral-500">
          {tour.destination.join(" › ")}
        </p>

        <div className="my-4 h-px w-full bg-neutral-200/70" />

        <div className="flex items-center justify-between">
          <Link
            href={`/tour/${tour.id}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-gold/40 bg-white/90 px-5 py-2 font-semibold text-ink backdrop-blur transition-colors hover:border-gold hover:bg-gold/10"
          >
            View Tour <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
