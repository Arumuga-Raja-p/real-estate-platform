"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BellRing, Check, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LiquidMetalBorder } from "@/components/ui/liquid-metal-button";
import { cn } from "@/lib/utils";

const ALERT_TOPICS = ["Buy", "Rent", "Price Drops"] as const;

export function FooterNewsletter() {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["Buy", "Price Drops"]);
  const [submitted, setSubmitted] = useState(false);

  function toggleTopic(topic: string) {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? (prev.length > 1 ? prev.filter((t) => t !== topic) : prev) : [...prev, topic]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="relative self-start rounded-2xl p-[2px] shadow-[0_20px_50px_rgba(7,18,38,0.32)]">
      <LiquidMetalBorder className="rounded-2xl" speed={0.45} />
      <div className="relative z-[1] overflow-hidden rounded-[calc(1rem-2px)] bg-white p-5 text-navy">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-gold/20 text-navy">
            <BellRing size={14} />
          </span>
          <p className="text-sm font-bold text-navy">Smart Property Alerts</p>
        </div>
        <span className="rounded-full bg-emerald/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald ring-1 ring-emerald/25">
          Instant
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-foreground-muted">
        Pick what you&apos;re tracking and get zero-brokerage alerts first.
      </p>

      {/* Interactive Alert Topic Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Alert preferences">
        {ALERT_TOPICS.map((topic) => {
          const active = selectedTopics.includes(topic);
          return (
            <button
              key={topic}
              type="button"
              onClick={() => toggleTopic(topic)}
              aria-pressed={active}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-200",
                active
                  ? "bg-navy text-white ring-1 ring-navy shadow-xs"
                  : "bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-200/70 hover:text-navy"
              )}
            >
              {active && <Check size={11} strokeWidth={2.6} className="text-gold" />}
              {topic}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-3.5 rounded-xl border border-emerald/25 bg-emerald/10 p-3 text-xs text-navy"
          >
            <div className="flex items-center gap-2 font-semibold text-navy">
              <CheckCircle2 size={15} className="shrink-0 text-emerald" />
              Alerts activated for {selectedTopics.join(", ")}!
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-1.5 cursor-pointer text-[11px] font-semibold text-emerald underline-offset-2 hover:underline"
            >
              Update preferences
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="mt-3.5 flex gap-2"
          >
            <Input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              className="h-10 rounded-xl border-slate-200 bg-slate-50 text-sm text-navy placeholder:text-slate-400 focus-visible:border-emerald focus-visible:ring-emerald/25"
            />
            <button
              type="submit"
              className="group relative inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-[#f5d89a]/80 bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-4 text-xs font-bold text-navy shadow-[0_3px_0_#8f6523,0_6px_14px_rgba(23,59,101,0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_0_#8f6523,0_10px_20px_rgba(214,168,95,0.35)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f6523] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {!reduceMotion && (
                <motion.span
                  aria-hidden
                  animate={{ x: ["-150%", "250%"] }}
                  transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />
              )}
              <span className="relative z-10">Join</span>
              <ArrowRight size={13} className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
