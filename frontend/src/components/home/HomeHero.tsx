"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Home, MapPin, Building2, IndianRupee, Search, ChevronDown, Check, type LucideIcon } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { CountUp } from "@/components/motion/CountUp";
import { LiquidMetalBorder } from "@/components/ui/liquid-metal-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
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

const PROPERTY_TYPE_ITEMS: { value: string; label: string }[] = [
  { value: "ALL", label: "Any type" },
  ...PROPERTY_TYPE_OPTIONS,
];

function HeroFilterDropdown({
  icon: Icon,
  label,
  valueLabel,
  options,
  selectedValue,
  onSelect,
  className,
}: {
  icon: LucideIcon;
  label: string;
  valueLabel: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "group flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left outline-none transition-colors hover:bg-background-subtle/70 sm:flex-1 sm:rounded-full sm:px-3.5 sm:py-1.5",
          className
        )}
      >
        <Icon size={15} className="shrink-0 text-emerald" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[10px] font-medium leading-tight text-foreground-muted">{label}</span>
          <span className="truncate text-[13px] font-medium leading-4 text-foreground">
            {valueLabel}
          </span>
        </span>
        <ChevronDown
          size={14}
          className="shrink-0 text-foreground-muted transition-transform duration-200 group-aria-expanded:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={10}
        className="min-w-48 rounded-2xl border border-border/80 bg-white/95 p-1.5 shadow-xl backdrop-blur-md"
      >
        {options.map((opt) => {
          const active = opt.value === selectedValue;
          return (
            <DropdownMenuItem
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13px] transition-colors focus:bg-emerald/10 focus:text-emerald",
                active ? "bg-emerald/10 font-semibold text-emerald" : "font-medium text-foreground"
              )}
            >
              <span>{opt.label}</span>
              {active && <Check size={14} className="shrink-0 text-emerald" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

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
    <section ref={sectionRef} className="-mt-18 px-2 sm:-mt-21 sm:px-3">
      <div className="relative rounded-[2rem] p-[2px] shadow-2xl">
        <LiquidMetalBorder className="rounded-[2rem]" />
        <div className="relative z-[1] isolate flex min-h-[560px] flex-col overflow-hidden rounded-[calc(2rem-2px)] bg-navy sm:min-h-[640px] lg:min-h-[clamp(580px,calc(100svh-6.5rem),690px)]">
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
          <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/55 to-navy/85 sm:hidden" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
        </div>

        {/* Trusted-by badge */}
        <div className="absolute right-5 top-6 hidden items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur xl:flex">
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

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-5 px-4 pb-10 pt-20 sm:gap-6 sm:px-8 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="flex max-w-2xl flex-col gap-3.5 sm:gap-4">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold text-navy backdrop-blur sm:px-4 sm:py-1.5">
              <Home size={13} />
              Buy &middot; Rent &middot; List
            </span>

            <h1 className="text-[2rem] leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <AnimatedText text="Discover spaces that" className="block sm:whitespace-nowrap" />
              <span className="block">
                feel like{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#34d399] via-[#a7c97c] to-gold bg-clip-text text-transparent">
                    Home
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 14"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full text-gold"
                  >
                    <path
                      d="M 2 12 Q 90 1 178 10.5 Q 90 9 2 12 Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="max-w-lg text-sm text-white/85 sm:text-base">
              Find handpicked properties for rent or sale that match your lifestyle and budget -
              straight from the owner, zero brokerage.
            </p>
          </div>

          {/* Search pill */}
          <form
            onSubmit={handleSubmit}
            className="mt-1 grid w-full max-w-2xl grid-cols-2 rounded-2xl bg-white p-1.5 shadow-2xl sm:mt-2 sm:flex sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-1.5"
          >
            <label className="col-span-2 flex items-center gap-2 border-b border-border/70 px-3 py-2 sm:col-span-1 sm:flex-1 sm:border-b-0 sm:border-r sm:border-border sm:px-3.5 sm:py-1.5">
              <MapPin size={15} className="shrink-0 text-emerald" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[10px] font-medium leading-tight text-foreground-muted">Location</span>
                <input
                  id="hero-city"
                  name="city"
                  aria-label="City"
                  placeholder="e.g. Chennai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-4.5 w-full truncate bg-transparent text-[13px] font-medium leading-4 text-foreground outline-none placeholder:text-foreground-muted placeholder:font-normal"
                />
              </span>
            </label>

            <HeroFilterDropdown
              icon={Building2}
              label="Property type"
              valueLabel={
                PROPERTY_TYPE_ITEMS.find((item) => item.value === propertyType)?.label ?? "Any type"
              }
              options={PROPERTY_TYPE_ITEMS}
              selectedValue={propertyType}
              onSelect={(val) => setPropertyType(val as PropertyType | "ALL")}
              className="col-span-1 border-r border-border/70 sm:rounded-none sm:border-border"
            />

            <HeroFilterDropdown
              icon={IndianRupee}
              label="Price range"
              valueLabel={PRICE_RANGES[priceRangeIndex].label}
              options={PRICE_RANGES.map((range, i) => ({ value: String(i), label: range.label }))}
              selectedValue={String(priceRangeIndex)}
              onSelect={(val) => setPriceRangeIndex(Number(val))}
              className="col-span-1 sm:rounded-none"
            />

            <button
              type="submit"
              className="col-span-2 mt-1 flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald px-5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-hover hover:shadow-md active:translate-y-0 sm:col-span-1 sm:mt-0 sm:rounded-full sm:text-sm"
            >
              <Search size={15} />
              Search
            </button>
          </form>

          <dl className="grid grid-cols-3 divide-x divide-white/15 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-4 sm:divide-x-0">
            <div className="pr-2 sm:pr-0">
              <dt className="sr-only">Properties listed</dt>
              <dd className="text-xl font-bold text-white sm:text-2xl">
                <CountUp to={50000} suffix="+" />
              </dd>
              <p className="text-xs text-white/70 sm:text-sm">Properties listed</p>
            </div>
            <div className="px-2 sm:px-0">
              <dt className="sr-only">Brokerage</dt>
              <dd className="text-xl font-bold text-white sm:text-2xl">
                <CountUp to={0} suffix="%" />
              </dd>
              <p className="text-xs text-white/70 sm:text-sm">Brokerage</p>
            </div>
            <div className="pl-2 sm:pl-0">
              <dt className="sr-only">Verified owners</dt>
              <dd className="text-xl font-bold text-white sm:text-2xl">
                <CountUp to={10000} suffix="+" />
              </dd>
              <p className="text-xs text-white/70 sm:text-sm">Verified owners</p>
            </div>
          </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
