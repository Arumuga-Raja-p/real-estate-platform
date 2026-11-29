"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Lock, ShieldCheck, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PRICE_PRESETS = [
  { label: "₹50L", brokerFee: "₹1,00,000" },
  { label: "₹1Cr", brokerFee: "₹2,00,000" },
  { label: "₹2Cr", brokerFee: "₹4,00,000" },
] as const;

const PUBLISH_STEPS = ["Details", "Photos", "Live"] as const;
const VISIT_SLOTS = ["10:30 AM", "4:00 PM", "6:30 PM"] as const;

function BentoShell({
  children,
  className,
  delay = 0,
  reduceMotion,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: DURATION.slow, delay, ease: EASE_PREMIUM }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-emerald/40 hover:shadow-lg",
        className
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at 50% 0%, rgba(15, 118, 110, 0.08), transparent 70%)",
        }}
      />
      {children}
    </motion.article>
  );
}

function ZeroBrokerageCard({ reduceMotion }: { reduceMotion: boolean | null }) {
  const [selected, setSelected] = useState(1);
  const preset = PRICE_PRESETS[selected];

  return (
    <BentoShell className="md:col-span-3" delay={0} reduceMotion={reduceMotion}>
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Image
          src="/icons/3d/rupee.png"
          alt=""
          width={72}
          height={72}
          className="shrink-0 drop-shadow-[0_12px_18px_rgba(23,43,77,0.18)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
        />

        <div className="flex flex-1 flex-col gap-2.5 rounded-2xl border border-border/80 bg-background-subtle p-3.5 sm:max-w-[280px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[11px] font-medium text-foreground-muted">Property value</span>
            <div className="flex gap-1">
              {PRICE_PRESETS.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSelected(i)}
                  className={cn(
                    "cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors",
                    selected === i
                      ? "bg-navy text-white"
                      : "bg-card text-foreground-muted hover:text-navy"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-foreground-muted">Broker (2%)</span>
            <span className="font-semibold text-error/80 line-through">{preset.brokerFee}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-emerald/10 px-2.5 py-1.5">
            <span className="text-xs font-semibold text-emerald">You save</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={preset.brokerFee}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: DURATION.fast }}
                className="text-sm font-bold text-emerald tabular-nums"
              >
                {preset.brokerFee}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="text-[17px] font-semibold text-foreground">Zero brokerage</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          List and browse without paying a single rupee in broker fees.
        </p>
      </div>
    </BentoShell>
  );
}

function SecurityVerifyCard({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <BentoShell className="md:col-span-3" delay={0.08} reduceMotion={reduceMotion}>
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative shrink-0">
          <Image
            src="/icons/3d/shield.png"
            alt=""
            width={72}
            height={72}
            className="drop-shadow-[0_12px_18px_rgba(23,43,77,0.18)] transition-transform duration-300 group-hover:scale-105"
          />
          {!reduceMotion && (
            <motion.span
              aria-hidden
              className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-emerald text-white shadow-sm"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Lock size={12} />
            </motion.span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 rounded-2xl border border-border/80 bg-background-subtle p-3.5 sm:max-w-[300px]">
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-foreground-muted">
            <span className="rounded bg-card px-2 py-0.5 font-mono text-[10px] text-navy shadow-xs">
              Edit request
            </span>
            <div className="relative flex-1 overflow-hidden">
              <svg viewBox="0 0 80 12" className="h-3 w-full" aria-hidden>
                <line x1="2" y1="6" x2="78" y2="6" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
              {!reduceMotion && (
                <motion.span
                  className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-emerald shadow-[0_0_8px_rgba(15,118,110,0.9)]"
                  animate={{ left: ["4%", "90%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald/12 px-2 py-0.5 text-[10px] font-semibold text-emerald">
              <ShieldCheck size={11} />
              Authorized
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-card px-2.5 py-1.5 font-mono text-[11px] text-foreground">
            <span>ownerId === userId</span>
            <span className="font-semibold text-emerald">200 OK</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="text-[17px] font-semibold text-foreground">Server-verified ownership</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          Every edit or delete is checked against the real owner on our backend, not just the UI.
        </p>
      </div>
    </BentoShell>
  );
}

function VerifiedOwnersCard({
  isInView,
  reduceMotion,
}: {
  isInView: boolean;
  reduceMotion: boolean | null;
}) {
  const [showVerified, setShowVerified] = useState(true);

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const id = setInterval(() => setShowVerified((v) => !v), 2600);
    return () => clearInterval(id);
  }, [isInView, reduceMotion]);

  return (
    <BentoShell className="md:col-span-2" delay={0.14} reduceMotion={reduceMotion}>
      <div className="relative z-10 flex flex-col items-start gap-4">
        <div className="flex w-full items-center justify-between">
          <div className="relative flex size-14 items-center justify-center">
            {!reduceMotion && (
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full bg-emerald/15"
                animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <Image
              src="/icons/3d/tick.png"
              alt=""
              width={52}
              height={52}
              className="relative drop-shadow-[0_10px_16px_rgba(23,43,77,0.18)] transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          <AnimatePresence mode="wait">
            {showVerified ? (
              <motion.span
                key="verified"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{ duration: DURATION.fast }}
                className="inline-flex items-center gap-1 rounded-full bg-emerald/12 px-2.5 py-1 text-[11px] font-semibold text-emerald"
              >
                <Check size={12} />
                Owner verified
              </motion.span>
            ) : (
              <motion.span
                key="blocked"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{ duration: DURATION.fast }}
                className="inline-flex items-center gap-1 rounded-full bg-error/10 px-2.5 py-1 text-[11px] font-semibold text-error"
              >
                <X size={12} />
                Agents blocked
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="text-[17px] font-semibold text-foreground">Verified owners</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          Every listing comes straight from the property owner, not an agent.
        </p>
      </div>
    </BentoShell>
  );
}

function ListInMinutesCard({
  isInView,
  reduceMotion,
}: {
  isInView: boolean;
  reduceMotion: boolean | null;
}) {
  const [step, setStep] = useState(2);

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const id = setInterval(() => setStep((s) => (s + 1) % PUBLISH_STEPS.length), 1900);
    return () => clearInterval(id);
  }, [isInView, reduceMotion]);

  return (
    <BentoShell className="md:col-span-2" delay={0.2} reduceMotion={reduceMotion}>
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Image
            src="/icons/3d/clock.png"
            alt=""
            width={52}
            height={52}
            className="drop-shadow-[0_10px_16px_rgba(23,43,77,0.18)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          />
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2.5 py-1 text-[11px] font-semibold text-navy">
            <Sparkles size={11} />
            ~3 min
          </span>
        </div>

        <div className="flex items-center justify-between gap-1.5 rounded-xl bg-background-subtle p-2">
          {PUBLISH_STEPS.map((label, i) => {
            const done = i <= step;
            return (
              <div
                key={label}
                className={cn(
                  "flex flex-1 items-center justify-center gap-1 rounded-lg py-1 text-[11px] font-medium transition-colors duration-300",
                  done ? "bg-card text-emerald shadow-xs" : "text-foreground-muted"
                )}
              >
                <Check size={11} className={done ? "opacity-100" : "opacity-30"} />
                {label}
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mt-5">
        <h3 className="text-[17px] font-semibold text-foreground">List in minutes</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          Add details, upload photos, and publish your property the same day.
        </p>
      </div>
    </BentoShell>
  );
}

function VisitScheduleCard({ reduceMotion }: { reduceMotion: boolean | null }) {
  const [slotIndex, setSlotIndex] = useState(1);

  return (
    <BentoShell className="md:col-span-2" delay={0.26} reduceMotion={reduceMotion}>
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Image
            src="/icons/3d/calendar.webp"
            alt=""
            width={52}
            height={52}
            className="drop-shadow-[0_10px_16px_rgba(23,43,77,0.18)] transition-transform duration-300 group-hover:scale-110"
          />
          <span className="rounded-full bg-emerald/12 px-2.5 py-1 text-[11px] font-semibold text-emerald">
            Slot confirmed ✓
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-background-subtle p-1.5">
          {VISIT_SLOTS.map((slot, i) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSlotIndex(i)}
              className={cn(
                "flex-1 cursor-pointer rounded-lg py-1 text-[11px] font-medium transition-all",
                slotIndex === i
                  ? "bg-navy text-white shadow-xs"
                  : "text-foreground-muted hover:text-foreground"
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-5">
        <h3 className="text-[17px] font-semibold text-foreground">Direct visit scheduling</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          Pick a date and time slot directly with the owner — zero follow-up spam.
        </p>
      </div>
    </BentoShell>
  );
}

export function WhyChooseUs() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { margin: "-10% 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = gridRef.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--wy-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--wy-my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--wy-active", "1");
  };

  const handlePointerLeave = () => {
    gridRef.current?.style.setProperty("--wy-active", "0");
  };

  return (
    <Reveal>
      <div id="why-choose-us" className="flex flex-col gap-10 scroll-mt-28">
        <SectionHeading
          title="Why choose us"
          description="No brokers. No hidden fees. Just owners and buyers."
          align="center"
        />

        <div
          ref={gridRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative rounded-[2rem] border border-border/60 bg-background-subtle/70 p-4 sm:p-6"
        >
          {!reduceMotion && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
              style={{
                opacity: "var(--wy-active, 0)",
                background:
                  "radial-gradient(460px circle at var(--wy-mx, 50%) var(--wy-my, 50%), rgba(15, 118, 110, 0.08), rgba(214, 168, 95, 0.05) 45%, transparent 75%)",
              }}
            />
          )}

          <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-6">
            <ZeroBrokerageCard reduceMotion={reduceMotion} />
            <SecurityVerifyCard reduceMotion={reduceMotion} />
            <VerifiedOwnersCard isInView={isInView} reduceMotion={reduceMotion} />
            <ListInMinutesCard isInView={isInView} reduceMotion={reduceMotion} />
            <VisitScheduleCard reduceMotion={reduceMotion} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
