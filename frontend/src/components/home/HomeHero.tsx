"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Home, MapPin, Building2, IndianRupee, Search } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { CountUp } from "@/components/motion/CountUp";
import { HERO_IMAGES, TESTIMONIAL_AVATARS } from "@/lib/images";
import { PROPERTY_TYPE_OPTIONS } from "@/constants/property";
import type { PropertyType } from "@/types/property";

const PRICE_RANGES = [
  { label: "Any budget", min: undefined, max: undefined },
  { label: "Under ₹50L", min: undefined, max: 5_000_000 },
  { label: "₹50L – ₹1Cr", min: 5_000_000, max: 10_000_000 },
  { label: "₹1Cr – ₹2Cr", min: 10_000_000, max: 20_000_000 },
  { label: "Above ₹2Cr", min: 20_000_000, max: undefined },
] as const;

export function HomeHero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10% 0px -10% 0px" });

  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState<PropertyType | "ALL">("ALL");
  const [priceRangeIndex, setPriceRangeIndex] = useState(0);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  // Crossfades through the hero backdrop every 6s - but only while the hero
  // is actually in the viewport, so it doesn't keep re-rendering a section
  // the user has already scrolled past.
  useEffect(() => {
    if (!isInView) return;
    const id = setInterval(() => setHeroImageIndex((i) => (i + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(id);
  }, [isInView]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const range = PRICE_RANGES[priceRangeIndex];
    const params = new URLSearchParams();
    if (city.trim()) params.set("city", city.trim());
    if (propertyType !== "ALL") params.set("propertyType", propertyType);
    if (range.min) params.set("minPrice", String(range.min));
    if (range.max) params.set("maxPrice", String(range.max));
    router.push(`/properties${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <section ref={sectionRef} className="px-2 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[2rem] shadow-2xl">
        <div className="absolute inset-0 -z-10">
          <AnimatePresence mode="sync">
            <motion.div
              key={heroImageIndex}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0"
            >
              <Image
                src={HERO_IMAGES[heroImageIndex]}
                alt=""
                fill
                priority={heroImageIndex === 0}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        </div>

        {/* Trusted-by badge */}
        <div className="absolute right-5 top-5 hidden items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur sm:flex">
          <div className="flex -space-x-2">
            {TESTIMONIAL_AVATARS.map((src, i) => (
              <div key={src} className="relative size-7 overflow-hidden rounded-full ring-2 ring-white">
                <Image src={src} alt="" fill sizes="28px" className="object-cover" />
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold leading-tight text-navy">
            Trusted by 10,000+
            <br />
            Verified owners
          </p>
        </div>

        <div className="flex flex-col gap-8 px-6 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20 lg:px-14 lg:pb-14 lg:pt-24">
          <div className="flex max-w-xl flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-navy backdrop-blur">
              <Home size={13} />
              Buy &middot; Rent &middot; List
            </span>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <AnimatedText text="Discover spaces that" className="block" />
              <span className="block">
                feel like{" "}
                <span className="bg-gradient-to-r from-emerald to-gold bg-clip-text text-transparent underline decoration-gold decoration-4 underline-offset-8">
                  Home
                </span>
              </span>
            </h1>

            <p className="max-w-md text-base text-white/85 sm:text-lg">
              Find handpicked properties for rent or sale that match your lifestyle and budget -
              straight from the owner, zero brokerage.
            </p>
          </div>

          {/* Search pill */}
          <form
            onSubmit={handleSubmit}
            className="mt-4 flex w-full max-w-4xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-2"
          >
            <label className="flex flex-1 items-center gap-2 rounded-xl px-4 py-2.5 sm:border-r sm:border-border">
              <MapPin size={16} className="shrink-0 text-emerald" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-medium text-foreground-muted">Location</span>
                <input
                  aria-label="City"
                  placeholder="e.g. Chennai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full truncate bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-foreground-muted placeholder:font-normal"
                />
              </span>
            </label>

            <label className="flex flex-1 items-center gap-2 rounded-xl px-4 py-2.5 sm:border-r sm:border-border">
              <Building2 size={16} className="shrink-0 text-emerald" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-medium text-foreground-muted">Property type</span>
                <select
                  aria-label="Property type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as PropertyType | "ALL")}
                  className="w-full truncate bg-transparent text-sm font-medium text-foreground outline-none"
                >
                  <option value="ALL">Any type</option>
                  {PROPERTY_TYPE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <label className="flex flex-1 items-center gap-2 rounded-xl px-4 py-2.5">
              <IndianRupee size={16} className="shrink-0 text-emerald" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-medium text-foreground-muted">Price range</span>
                <select
                  aria-label="Price range"
                  value={priceRangeIndex}
                  onChange={(e) => setPriceRangeIndex(Number(e.target.value))}
                  className="w-full truncate bg-transparent text-sm font-medium text-foreground outline-none"
                >
                  {PRICE_RANGES.map((range, i) => (
                    <option key={range.label} value={i}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-emerald px-6 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-hover hover:shadow-md active:translate-y-0"
            >
              <Search size={16} />
              Search
            </button>
          </form>

          <dl className="flex flex-wrap items-center gap-x-10 gap-y-4">
            <div>
              <dt className="sr-only">Properties listed</dt>
              <dd className="text-2xl font-bold text-white">
                <CountUp to={50000} suffix="+" />
              </dd>
              <p className="text-sm text-white/70">Properties listed</p>
            </div>
            <div>
              <dt className="sr-only">Brokerage</dt>
              <dd className="text-2xl font-bold text-white">
                <CountUp to={0} suffix="%" />
              </dd>
              <p className="text-sm text-white/70">Brokerage</p>
            </div>
            <div>
              <dt className="sr-only">Verified owners</dt>
              <dd className="text-2xl font-bold text-white">
                <CountUp to={10000} suffix="+" />
              </dd>
              <p className="text-sm text-white/70">Verified owners</p>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
