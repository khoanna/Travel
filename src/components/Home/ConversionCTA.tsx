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
