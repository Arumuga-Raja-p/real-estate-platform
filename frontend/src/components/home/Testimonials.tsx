"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { TESTIMONIAL_AVATARS } from "@/lib/images";

// Illustrative testimonials - no backend endpoint for reviews exists.
const TESTIMONIALS = [
  {
    quote:
      "I listed my apartment on a Saturday morning and had three genuine inquiries by Monday - all from owners' buyers, no broker calls.",
    name: "Priya Sharma",
    role: "Sold in Indiranagar, Bangalore",
  },
  {
    quote:
      "Zero brokerage meant I saved almost two lakhs on my new flat. The direct-owner contact made negotiation so much simpler too.",
    name: "Arjun Mehta",
    role: "Bought in Whitefield, Bangalore",
  },
  {
    quote:
      "As a first-time landlord, the platform made listing dead simple - photos, pricing, done in fifteen minutes.",
    name: "Lakshmi Iyer",
    role: "Rented out in T Nagar, Chennai",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const testimonial = TESTIMONIALS[index];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <Reveal>
      <div className="flex flex-col items-center gap-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">What our users say</h2>
        </div>

        <div className="relative flex w-full max-w-2xl items-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground-muted hover:bg-background-subtle"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="relative flex-1 overflow-hidden rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <Quote className="mx-auto mb-4 size-8 text-emerald/40" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-lg text-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <Image
                    src={TESTIMONIAL_AVATARS[index]}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-foreground-muted">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground-muted hover:bg-background-subtle"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex gap-1.5">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-emerald" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
