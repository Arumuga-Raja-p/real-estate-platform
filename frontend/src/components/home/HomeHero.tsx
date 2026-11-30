"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Compass,
  Home,
  IndianRupee,
  KeyRound,
  MapPin,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { CountUp } from "@/components/motion/CountUp";
import Particles from "@/components/ui/particles";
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
import { EASE_PREMIUM } from "@/lib/motion";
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

const SHOWCASE_SLIDES = [
  {
    image: HERO_IMAGES[0],
    title: "Skyline Glass Villa",
    location: "Besant Nagar, Chennai",
    price: "₹1.85 Cr",
    tag: "Direct Owner",
    coords: "13.0002° N · 80.2668° E",
  },
  {
    image: HERO_IMAGES[1],
    title: "Courtyard Pool Residence",
    location: "Indiranagar, Bangalore",
    price: "₹2.40 Cr",
    tag: "Zero Brokerage",
    coords: "12.9784° N · 77.6408° E",
  },
  {
    image: HERO_IMAGES[2],
    title: "Marina Horizon Penthouse",
    location: "Bandra West, Mumbai",
    price: "₹3.10 Cr",
    tag: "Verified Listing",
    coords: "19.0596° N · 72.8295° E",
  },
] as const;

const HOTSPOTS = [
  {
    id: "brokerage",
    x: "24%",
    y: "32%",
    label: "0% Brokerage",
    detail: "Save ₹2L+ directly on every ₹1Cr deal",
  },
  {
    id: "verified",
    x: "68%",
    y: "26%",
    label: "Verified Owners",
    detail: "Direct owner-to-buyer contact, zero spam",
  },
  {
    id: "visits",
    x: "56%",
    y: "64%",
    label: "Instant Visits",
    detail: "Book your preferred tour slot in 1 click",
  },
] as const;

const INTENT_TABS = [
  { id: "buy", label: "Buy", icon: Home },
  { id: "rent", label: "Rent", icon: KeyRound },
] as const;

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
          className,
        )}
      >
        <Icon size={15} className="shrink-0 text-emerald" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[10px] font-medium leading-tight text-foreground-muted">
            {label}
          </span>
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
                active
                  ? "bg-emerald/10 font-semibold text-emerald"
                  : "font-medium text-foreground",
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
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10% 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  const [intent, setIntent] = useState<"buy" | "rent">("buy");
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState<PropertyType | "ALL">("ALL");
  const [priceRangeIndex, setPriceRangeIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string>("brokerage");
  const [twilightMode, setTwilightMode] = useState(true);

  // Smooth 3D tilt & cursor glow on the hero stage
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);
  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const glowX = useTransform(smoothX, [0, 1], ["15%", "85%"]);
  const glowY = useTransform(smoothY, [0, 1], ["15%", "85%"]);
  const stageGlow = useMotionTemplate`radial-gradient(360px circle at ${glowX} ${glowY}, rgba(214, 168, 95, 0.22), rgba(15, 118, 110, 0.16) 45%, transparent 75%)`;

  useEffect(() => {
    if (!isInView) return;
    const id = setInterval(
      () => setSlideIndex((i) => (i + 1) % SHOWCASE_SLIDES.length),
      5500,
    );
    return () => clearInterval(id);
  }, [isInView]);

  const handleStageMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === "touch") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(
      Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
    );
    pointerY.set(
      Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    );
  };

  const handleStageLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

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

  const activeSlide = SHOWCASE_SLIDES[slideIndex];

  return (
    <section ref={sectionRef} className="-mt-18 px-2 sm:-mt-21 sm:px-3">
      <div className="relative rounded-[2rem] p-[2px] shadow-2xl">
        <LiquidMetalBorder className="rounded-[2rem]" />

        <div
          ref={stageRef}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
          style={{
            backgroundColor: "#0e2644",
            backgroundImage: "linear-gradient(135deg, #0e2644 0%, #173b65 52%, #0c4a46 100%)",
          }}
          className="relative z-[1] isolate flex min-h-[600px] flex-col overflow-hidden rounded-[calc(2rem-2px)] bg-navy sm:min-h-[660px] lg:min-h-[clamp(610px,calc(100svh-5.5rem),730px)]"
        >
          {/* Interactive Particles WebGL background in light project colors */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <Particles
              particleColors={["#34d399", "#6ee7b7", "#d6a85f", "#f3d9a4", "#ffffff"]}
              particleCount={180}
              particleSpread={10}
              speed={0.12}
              particleBaseSize={95}
              glow={0.6}
              twinkle={0.35}
              moveParticlesOnHover
              hoverEffect="parallax"
              opacity={0.85}
            />
          </div>

          {/* Architectural wireframe grid + ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{ background: stageGlow }}
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-emerald/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 -z-10 size-96 rounded-full bg-gold/15 blur-3xl"
          />

          <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 pb-12 pt-22 sm:px-8 sm:pb-24 sm:pt-26 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* LEFT COLUMN: Editorial Headline + Intent Tabs + Glass Search Pill + Stats */}
            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  <span className="relative flex size-2">
                    {!reduceMotion && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-300 opacity-75" />
                    )}
                    <span className="relative size-2 rounded-full bg-emerald-300" />
                  </span>
                  Zero Brokerage · Direct Owners
                </span>

                <span className="hidden items-center gap-1.5 rounded-full border border-gold/30 bg-gold/15 px-3 py-1.5 text-xs font-medium text-gold backdrop-blur-md sm:inline-flex">
                  <Sparkles className="size-3.5" />
                  Handpicked Spaces
                </span>
              </div>

              <h1 className="text-[2.1rem] leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                <AnimatedText
                  text="Discover spaces that"
                  className="block sm:whitespace-nowrap"
                />
                <span className="block">
                  feel like{" "}
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-[#34d399] via-[#b7d98a] to-gold bg-clip-text text-transparent">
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

              <p className="max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Explore architectural homes, villas, and commercial spaces —
                connect directly with verified owners with zero middlemen.
              </p>

              {/* Intent Switcher + Search Pill */}
              <div className="mt-1 flex flex-col gap-2.5">
                <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-md">
                  {INTENT_TABS.map((tab) => {
                    const active = intent === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setIntent(tab.id)}
                        className={cn(
                          "relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                          active
                            ? "text-navy"
                            : "text-white/80 hover:text-white",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-intent-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-white shadow-sm"
                          />
                        )}
                        <Icon className="relative z-10 size-3.5" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="grid w-full max-w-2xl grid-cols-2 rounded-2xl border border-white/30 bg-white/95 p-1.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:flex sm:flex-row sm:items-center sm:gap-0 sm:rounded-full"
                >
                  <label className="col-span-2 flex items-center gap-2 border-b border-border/70 px-3 py-2 sm:col-span-1 sm:flex-1 sm:border-b-0 sm:border-r sm:border-border sm:px-3.5 sm:py-1.5">
                    <MapPin size={15} className="shrink-0 text-emerald" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[10px] font-medium leading-tight text-foreground-muted">
                        Location
                      </span>
                      <input
                        id="hero-city"
                        name="city"
                        aria-label="City"
                        placeholder="e.g. Chennai"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="h-4.5 w-full truncate bg-transparent text-[13px] font-medium leading-4 text-foreground outline-none placeholder:font-normal placeholder:text-foreground-muted"
                      />
                    </span>
                  </label>

                  <HeroFilterDropdown
                    icon={Building2}
                    label="Property type"
                    valueLabel={
                      PROPERTY_TYPE_ITEMS.find(
                        (item) => item.value === propertyType,
                      )?.label ?? "Any type"
                    }
                    options={PROPERTY_TYPE_ITEMS}
                    selectedValue={propertyType}
                    onSelect={(val) =>
                      setPropertyType(val as PropertyType | "ALL")
                    }
                    className="col-span-1 border-r border-border/70 sm:rounded-none sm:border-border"
                  />

                  <HeroFilterDropdown
                    icon={IndianRupee}
                    label="Price range"
                    valueLabel={PRICE_RANGES[priceRangeIndex].label}
                    options={PRICE_RANGES.map((range, i) => ({
                      value: String(i),
                      label: range.label,
                    }))}
                    selectedValue={String(priceRangeIndex)}
                    onSelect={(val) => setPriceRangeIndex(Number(val))}
                    className="col-span-1 sm:rounded-none"
                  />

                  <button
                    type="submit"
                    className="col-span-2 mt-1 flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald px-5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-hover hover:shadow-md active:translate-y-0 sm:col-span-1 sm:mt-0 sm:rounded-full sm:text-sm"
                  >
                    <Search size={15} />
                    Search
                  </button>
                </form>
              </div>

              {/* Animated Trust Metrics */}
              <dl className="mt-1 grid grid-cols-3 divide-x divide-white/15 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10 sm:gap-y-4 sm:divide-x-0">
                <div className="pr-2 sm:pr-0">
                  <dt className="sr-only">Properties listed</dt>
                  <dd className="text-xl font-bold text-white sm:text-2xl">
                    <CountUp to={50000} suffix="+" />
                  </dd>
                  <p className="text-xs text-white/70 sm:text-sm">
                    Properties listed
                  </p>
                </div>
                <div className="px-2 sm:px-0">
                  <dt className="sr-only">Brokerage</dt>
                  <dd className="text-xl font-bold text-gold sm:text-2xl">
                    <CountUp to={0} suffix="%" />
                  </dd>
                  <p className="text-xs text-white/70 sm:text-sm">Brokerage</p>
                </div>
                <div className="pl-2 sm:pl-0">
                  <dt className="sr-only">Verified owners</dt>
                  <dd className="text-xl font-bold text-white sm:text-2xl">
                    <CountUp to={10000} suffix="+" />
                  </dd>
                  <p className="text-xs text-white/70 sm:text-sm">
                    Verified owners
                  </p>
                </div>
              </dl>
            </div>

            {/* RIGHT COLUMN: Interactive 3D Architectural Showcase + Hotspots */}
            <div className="relative mx-auto hidden w-full max-w-[480px] [perspective:1200px] lg:block">
              <motion.div
                style={reduceMotion ? undefined : { rotateX, rotateY }}
                className="relative rounded-[1.75rem] border border-white/20 bg-white/10 p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              >
                {/* Top architectural telemetry bar */}
                <div className="mb-2.5 flex items-center justify-between gap-2 px-1 text-[11px] font-medium text-white/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="size-3.5 text-gold" />
                    <span className="font-mono tracking-tight">
                      {activeSlide.coords}
                    </span>
                  </span>

                  {/* Day / Twilight Lighting Switcher */}
                  <button
                    type="button"
                    onClick={() => setTwilightMode((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    {twilightMode ? (
                      <>
                        <Moon className="size-3 text-gold" />
                        <span>Twilight</span>
                      </>
                    ) : (
                      <>
                        <Sun className="size-3 text-amber-300" />
                        <span>Daylight</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Main 3D property visual with interactive hotspots */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-navy">
                  <AnimatePresence mode="sync">
                    <motion.div
                      key={slideIndex}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease: EASE_PREMIUM }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeSlide.image}
                        alt={activeSlide.title}
                        fill
                        priority={slideIndex === 0}
                        sizes="(min-width: 1024px) 460px, 100vw"
                        className={cn(
                          "object-cover transition-all duration-700",
                          twilightMode
                            ? "brightness-90 contrast-105 saturate-110"
                            : "brightness-105",
                        )}
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 transition-opacity duration-700",
                      twilightMode
                        ? "bg-gradient-to-t from-navy/90 via-navy/25 to-amber-500/10"
                        : "bg-gradient-to-t from-navy/75 via-transparent to-transparent",
                    )}
                  />

                  {/* Interactive architectural hotspots */}
                  {HOTSPOTS.map((spot) => {
                    const isOpen = activeHotspot === spot.id;
                    return (
                      <div
                        key={spot.id}
                        style={{ left: spot.x, top: spot.y }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveHotspot(spot.id)}
                          onMouseEnter={() => setActiveHotspot(spot.id)}
                          aria-label={spot.label}
                          className="group/pin relative flex size-7 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-navy/80 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-110"
                        >
                          {!reduceMotion && (
                            <span className="absolute inset-0 animate-ping rounded-full bg-gold/60" />
                          )}
                          <span
                            className={cn(
                              "relative size-2.5 rounded-full transition-colors",
                              isOpen ? "bg-gold" : "bg-emerald-300",
                            )}
                          />
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 6, scale: 0.94 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.95 }}
                              transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                              className="pointer-events-none absolute left-1/2 top-9 w-48 -translate-x-1/2 rounded-xl border border-white/25 bg-navy/90 p-2.5 text-left text-white shadow-xl backdrop-blur-md"
                            >
                              <p className="flex items-center gap-1 text-[11px] font-semibold text-gold">
                                <ShieldCheck className="size-3" />
                                {spot.label}
                              </p>
                              <p className="mt-0.5 text-[11px] leading-snug text-white/80">
                                {spot.detail}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* Bottom glass property info strip */}
                  <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-navy/80 px-3.5 py-2.5 text-white backdrop-blur-md">
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-emerald/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {activeSlide.tag}
                      </span>
                      <p className="mt-1 truncate text-sm font-semibold">
                        {activeSlide.title}
                      </p>
                      <p className="truncate text-[11px] text-white/75">
                        {activeSlide.location}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="text-sm font-bold text-gold">
                        {activeSlide.price}
                      </span>
                      <Link
                        href="/properties"
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-300 hover:underline"
                      >
                        Explore <ArrowUpRight className="size-3" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Slide selector pills */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    {SHOWCASE_SLIDES.map((s, idx) => (
                      <button
                        key={s.title}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Preview ${s.title}`}
                        className={cn(
                          "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                          idx === slideIndex
                            ? "w-7 bg-gold"
                            : "w-2 bg-white/30 hover:bg-white/55",
                        )}
                      />
                    ))}
                  </div>

                  {/* Trusted-by mini avatar stack */}
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {TESTIMONIAL_AVATARS.map((src) => (
                        <div
                          key={src}
                          className="relative size-6 overflow-hidden rounded-full ring-2 ring-navy"
                        >
                          <Image
                            src={src}
                            alt=""
                            fill
                            sizes="24px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-white/80">
                      10k+ owners
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
