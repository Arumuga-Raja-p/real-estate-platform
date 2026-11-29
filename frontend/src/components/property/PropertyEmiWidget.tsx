"use client";

import { useState } from "react";
import { Calculator, ChevronDown, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function PropertyEmiWidget({ price }: { price: number }) {
  const [open, setOpen] = useState(false);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(20);

  const brokerageSaved = price * 0.02;
  const principal = price * (1 - downPct / 100);
  const monthlyRate = 8.5 / 12 / 100;
  const months = years * 12;
  const emi =
    months > 0
      ? (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : 0;

  return (
    <div className="mt-5 flex flex-col gap-2.5 border-t border-border/80 pt-4">
      <div className="flex items-center justify-between rounded-xl border border-emerald/25 bg-emerald/10 px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald">
          <Sparkles className="size-3.5" />
          0% brokerage savings
        </span>
        <span className="font-bold text-emerald">{formatINR(brokerageSaved)}</span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-border/80 bg-background-subtle/70 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-emerald/40 hover:text-emerald"
      >
        <span className="inline-flex items-center gap-1.5">
          <Calculator className="size-3.5 text-emerald" />
          Estimate monthly EMI
        </span>
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 rounded-xl border border-border/80 bg-background-subtle/70 p-3 text-xs">
              <div className="flex items-baseline justify-between">
                <span className="text-foreground-muted">Est. EMI (8.5% p.a.)</span>
                <span className="text-base font-bold text-navy">{formatINR(emi)}/mo</span>
              </div>

              <label className="flex flex-col gap-1">
                <span className="flex justify-between text-foreground-muted">
                  <span>Down payment</span>
                  <span className="font-semibold text-foreground">{downPct}%</span>
                </span>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                  className="accent-emerald"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="flex justify-between text-foreground-muted">
                  <span>Loan tenure</span>
                  <span className="font-semibold text-foreground">{years} yrs</span>
                </span>
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={5}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="accent-emerald"
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
