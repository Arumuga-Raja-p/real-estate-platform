"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { EASE_PREMIUM } from "@/lib/motion";
import { CITY_IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

// Listing counts are illustrative marketing copy on the home page, same as
// the hero's trust stats - not fetched from the API. The actual per-city
// count would need a GROUP BY endpoint the backend doesn't expose yet.
const CITIES = [
  { name: "Bangalore", count: "12,400+" },
  { name: "Mumbai", count: "9,800+" },
  { name: "Chennai", count: "7,200+" },
  { name: "Delhi", count: "6,500+" },
  { name: "Hyderabad", count: "5,900+" },
  { name: "Pune", count: "4,300+" },
];

// A hand-built "skewed carousel" (cards tilt and scale as they slide away
// from center) - React Bits Pro ships one of these, but it's a paid
// registry component gated behind a license key this project doesn't have.
// This reproduces the same visual idea (tilt + depth on slide) with plain
// Framer Motion instead, same approach already used for the other
// React Bits-inspired effects on this page (see docs/UI_LIBRARIES.md).
export function PopularCities() {
  const [active, setActive] = useState(() => CITIES.findIndex((city) => city.name === "Chennai"));
  const reduceMotion = useReducedMotion();
  const hasDraggedRef = useRef(false);

  const go = (dir: 1 | -1) => setActive((i) => Math.max(0, Math.min(CITIES.length - 1, i + dir)));

  return (
    <Reveal>
      <div className="flex flex-col gap-6">
        <SectionHeading
          title="Popular cities"
          description="Explore listings in India's top real estate markets."
          align="center"
        />

        <div className="relative h-[280px] overflow-hidden sm:h-[320px]">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragStart={() => {
              hasDraggedRef.current = false;
            }}
            onDrag={(_, info) => {
              if (Math.abs(info.offset.x) > 5) hasDraggedRef.current = true;
            }}
            onDragEnd={(_, info) => {
              const threshold = 60;
              if (info.offset.x < -threshold) go(1);
              else if (info.offset.x > threshold) go(-1);
            }}
            className="absolute inset-0 flex cursor-grab items-center justify-center [perspective:1200px] active:cursor-grabbing"
          >
            {CITIES.map((city, i) => {
              const offset = i - active;
              const abs = Math.abs(offset);
              const visible = abs <= 2;

              const transform = reduceMotion
                ? "none"
                : `translateX(${offset * 58}%) scale(${1 - abs * 0.14}) rotate(${offset * -6}deg)`;

              return (
                <motion.div
                  key={city.name}
                  animate={{
                    transform,
                    opacity: visible ? 1 - abs * 0.32 : 0,
                    zIndex: 10 - abs,
                  }}
                  transition={{ duration: 0.55, ease: EASE_PREMIUM }}
                  style={{ pointerEvents: visible ? "auto" : "none" }}
                  className="absolute w-[72%] max-w-xs sm:w-[46%] sm:max-w-sm"
                >
                  <Link
                    href={`/properties?city=${encodeURIComponent(city.name)}`}
                    draggable={false}
                    onClick={(e) => {
                      if (hasDraggedRef.current) e.preventDefault();
                    }}
                    className={cn(
                      "group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl shadow-xl transition-shadow sm:h-64",
                      offset === 0 ? "ring-2 ring-emerald/60" : "shadow-md"
                    )}
                  >
                    <Image
                      src={CITY_IMAGES[city.name]}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 40vw, 72vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                    <div className={cn("relative z-10 p-4 text-white", offset > 0 && "text-right")}>
                      <p className="text-lg font-semibold">{city.name}</p>
                      <p className="text-sm text-white/80">{city.count} properties</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          <button
            type="button"
            aria-label="Previous city"
            onClick={() => go(-1)}
            disabled={active === 0}
            className="absolute left-0 top-1/2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-navy shadow-sm transition-colors hover:bg-background-subtle disabled:opacity-30 sm:flex"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next city"
            onClick={() => go(1)}
            disabled={active === CITIES.length - 1}
            className="absolute right-0 top-1/2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-navy shadow-sm transition-colors hover:bg-background-subtle disabled:opacity-30 sm:flex"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 sm:hidden">
          {CITIES.map((city, i) => (
            <button
              key={city.name}
              type="button"
              aria-label={`Go to ${city.name}`}
              onClick={() => setActive(i)}
              className={cn("h-1.5 rounded-full transition-all", i === active ? "w-5 bg-emerald" : "w-1.5 bg-border")}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
