"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

import type { TourDetail as TourDetailType } from "@/data";
import { tourList } from "@/data";
import Link from "next/link";
import TourDetail from "@/components/TourDetail/Detail";
import Button from "@/components/ui/Button";

export default function Page() {
  const params = useParams();
  const id = String(params?.id ?? "");

  const tour = tourList.find(
    (t: TourDetailType) => String(t.id) === id
  ) as TourDetailType | undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!tour) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center bg-ivory min-h-screen">
        <h1 className="font-display text-2xl font-bold text-ink">Tour not found</h1>
        <p className="mt-2 text-neutral-600">
          We couldn't find the tour you're looking for.
        </p>
        <div className="mt-6">
          <Button variant="primary" href="/tour">
            Back to all tours
          </Button>
        </div>
      </div>
    );
  }

  return <TourDetail tour={tour} />;
}
