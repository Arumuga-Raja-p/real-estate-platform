"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock, IndianRupee, Sparkles } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { LiquidMetalBorder } from "@/components/ui/liquid-metal-button";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import { CTA_BACKGROUND } from "@/lib/images";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

const TRUST_POINTS = ["No broker calls", "Direct buyer inquiries", "Zero hidden fees"] as const;

export function HomeCTA() {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { margin: "-10% 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const { openModal } = useCreatePropertyModal();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--cta-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--cta-my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--cta-active", "1");
  };

  const handlePointerLeave = () => {
    cardRef.current?.style.setProperty("--cta-active", "0");
  };

  return (
    <Reveal>
      <div className="relative rounded-[2rem] p-[2px] shadow-2xl">
        <LiquidMetalBorder className="rounded-[2rem]" speed={0.45} />

        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative z-[1] overflow-hidden rounded-[calc(2rem-2px)] bg-navy px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* Subtle architectural photo backdrop */}
          <Image
            src={CTA_BACKGROUND}
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover opacity-15 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/85 to-emerald/35" />

          {/* Architectural dot grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.28) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Interactive cursor spotlight */}
          {!reduceMotion && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: "var(--cta-active, 0)",
                background:
                  "radial-gradient(460px circle at var(--cta-mx, 50%) var(--cta-my, 50%), rgba(214, 168, 95, 0.22), rgba(15, 118, 110, 0.16) 45%, transparent 75%)",
              }}
            />
          )}

          {/* Animated ambient orbs */}
          <motion.div
            aria-hidden
            animate={
              isInView && !reduceMotion
                ? { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.12, 1] }
                : undefined
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-emerald/30 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={
              isInView && !reduceMotion
                ? { x: [0, -20, 0], y: [0, 16, 0], scale: [1, 1.1, 1] }
                : undefined
            }
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-gold/25 blur-3xl"
          />

          {/* Floating 3D-feel glass badges (desktop) */}
          <motion.div
            aria-hidden
            animate={isInView && !reduceMotion ? { y: [0, -9, 0], rotate: [-2, 0, -2] } : undefined}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-8 top-10 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-left text-white shadow-lg backdrop-blur-md lg:flex"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-gold text-navy shadow-inner">
              <IndianRupee size={16} strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-xs font-bold leading-tight">₹0 Listing Fee</p>
              <p className="text-[11px] text-white/70">Free forever for owners</p>
            </div>
          </motion.div>

          <motion.div
            aria-hidden
            animate={isInView && !reduceMotion ? { y: [0, 9, 0], rotate: [2, 0, 2] } : undefined}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-10 right-8 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-left text-white shadow-lg backdrop-blur-md lg:flex"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-emerald text-white shadow-inner">
              <Clock size={16} strokeWidth={2.3} />
            </span>
            <div>
              <p className="text-xs font-bold leading-tight">Go live in ~3 min</p>
              <p className="text-[11px] text-white/70">Instant buyer reach</p>
            </div>
          </motion.div>

          {/* Main center content */}
          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold backdrop-blur-sm"
            >
              <span className="relative flex size-2">
                {!reduceMotion && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-75" />
                )}
                <span className="relative size-2 rounded-full bg-gold" />
              </span>
              100% Free Property Listing
            </motion.span>

            <SectionHeading
              title="Have a property to sell or rent?"
              description="List it in minutes and reach buyers browsing the platform. Zero brokerage, always."
              align="center"
              headingClassName="max-w-2xl text-balance text-white"
              descriptionClassName="mx-auto max-w-md text-white/80"
            />

            {/* 3D Tactile Gold Button */}
            <div className="relative mt-2 inline-flex items-center justify-center">
              {isInView && !reduceMotion && (
                <motion.span
                  aria-hidden
                  animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.15, 0.45] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -inset-2 rounded-2xl bg-gold/35 blur-md"
                />
              )}

              <button
                type="button"
                onClick={openModal}
                className="group relative inline-flex h-13 cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-[#f5d89a]/70 bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-9 text-base font-bold text-navy shadow-[0_6px_0_#8f6523,0_14px_28px_rgba(0,0,0,0.35)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_0_#8f6523,0_18px_36px_rgba(214,168,95,0.4)] active:translate-y-1 active:shadow-[0_2px_0_#8f6523,0_6px_12px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                {/* Sweeping specular shimmer */}
                {isInView && !reduceMotion && (
                  <motion.span
                    aria-hidden
                    animate={{ x: ["-140%", "240%"] }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  />
                )}

                <Sparkles size={17} className="relative z-10 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                <span className="relative z-10">Post Free</span>
                <ArrowRight size={17} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/75">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-300" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
