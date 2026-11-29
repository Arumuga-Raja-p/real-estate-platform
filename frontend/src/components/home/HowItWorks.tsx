"use client";

import { useEffect, useRef, useState } from "react";
import { Search, MessageCircle, CalendarCheck, KeyRound } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STEPS = [
  { icon: Search, title: "Search", description: "Filter by city, budget, type, and bedrooms to find the right fit." },
  {
    icon: MessageCircle,
    title: "Connect directly with the owner",
    description: "No broker in between - send an inquiry and talk to the owner yourself.",
  },
  {
    icon: CalendarCheck,
    title: "Request a visit",
    description: "Pick a date and time slot, and the owner gets notified straight away.",
  },
  { icon: KeyRound, title: "Move in", description: "Finalize the deal directly with the owner. Zero brokerage, always." },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10% 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isInView || paused || reduceMotion) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => clearInterval(id);
  }, [isInView, paused, reduceMotion]);

  const progressRatio = active / (STEPS.length - 1);

  return (
    <Reveal>
      <div ref={sectionRef} className="flex flex-col gap-10">
        <SectionHeading title="How it works" description="From search to move-in, in four simple steps." align="center" />

        <div
          className="relative grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-6"
          onMouseLeave={() => setPaused(false)}
        >
          {/* Mobile/tablet vertical timeline track + animated progress fill & dot */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-19 left-10 top-10 w-0.5 -translate-x-1/2 bg-border lg:hidden"
          >
            <motion.div
              className="w-full origin-top bg-gradient-to-b from-emerald via-emerald to-gold"
              style={{ height: "100%" }}
              initial={false}
              animate={{ scaleY: progressRatio }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: DURATION.slow, ease: EASE_PREMIUM }
              }
            />
            {!reduceMotion && (
              <motion.span
                className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ring-4 ring-gold/30 shadow-[0_0_12px_rgba(214,168,95,0.85)]"
                initial={false}
                animate={{ top: `${progressRatio * 100}%` }}
                transition={{ duration: DURATION.slow, ease: EASE_PREMIUM }}
              />
            )}
          </div>

          {/* Desktop connector track + animated progress fill */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-11 hidden h-0.5 bg-border lg:block"
          >
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-emerald via-emerald to-gold"
              initial={false}
              animate={{ scaleX: progressRatio }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: DURATION.slow, ease: EASE_PREMIUM }
              }
            />
            {!reduceMotion && (
              <motion.span
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ring-4 ring-gold/30 shadow-[0_0_12px_rgba(214,168,95,0.85)]"
                initial={false}
                animate={{ left: `${progressRatio * 100}%` }}
                transition={{ duration: DURATION.slow, ease: EASE_PREMIUM }}
              />
            )}
          </div>

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = i === active;
            const isReached = i <= active;

            return (
              <motion.button
                key={step.title}
                type="button"
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onFocus={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onBlur={() => setPaused(false)}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: DURATION.slow, delay: i * 0.08, ease: EASE_PREMIUM }}
                className={cn(
                  "group relative flex cursor-pointer rounded-2xl border p-4 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-emerald max-lg:flex-row max-lg:items-start max-lg:gap-4 max-lg:text-left lg:flex-col lg:items-center lg:gap-3 lg:text-center",
                  isActive
                    ? "border-emerald/30 bg-card shadow-md"
                    : "border-transparent bg-transparent hover:border-border/80 hover:bg-card/60"
                )}
              >
                <div className="relative z-10 flex shrink-0 items-center justify-center max-lg:size-12 lg:size-14">
                  {isActive && !reduceMotion && (
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-emerald/25"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.45, opacity: 0 }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <motion.div
                    animate={
                      reduceMotion
                        ? undefined
                        : { scale: isActive ? 1.08 : 1 }
                    }
                    transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
                    className={cn(
                      "relative flex items-center justify-center rounded-full shadow-sm transition-colors duration-300 max-lg:size-12 lg:size-14",
                      isActive
                        ? "bg-emerald text-white ring-4 ring-emerald/15"
                        : isReached
                          ? "bg-navy text-white"
                          : "bg-navy/90 text-white group-hover:bg-navy"
                    )}
                  >
                    <Icon size={20} className="transition-transform duration-300 group-hover:scale-110 lg:size-[22px]" />
                    <span
                      className={cn(
                        "absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full text-[10px] font-bold shadow-sm transition-colors duration-300",
                        isActive
                          ? "bg-gold text-navy"
                          : "border border-border bg-card text-foreground-muted"
                      )}
                    >
                      {i + 1}
                    </span>
                  </motion.div>
                </div>

                <div className="flex flex-col gap-1 max-lg:flex-1 lg:items-center">
                  <span
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-wider transition-colors lg:hidden",
                      isActive ? "text-emerald" : "text-foreground-muted"
                    )}
                  >
                    Step 0{i + 1}
                  </span>
                  <h3
                    className={cn(
                      "font-semibold transition-colors duration-300",
                      isActive ? "text-navy" : "text-foreground"
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-foreground-muted">{step.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
