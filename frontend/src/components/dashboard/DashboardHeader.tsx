"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function DashboardHeader() {
  const { user } = useAuth();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-6 overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-r from-navy/[0.04] via-white to-emerald/[0.05] p-5 shadow-[0_6px_24px_rgba(23,43,77,0.04)] sm:p-6"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-gold/15 blur-2xl"
      />
      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
            <span className="relative flex size-1.5">
              {!reduceMotion && (
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald opacity-75" />
              )}
              <span className="relative size-1.5 rounded-full bg-emerald" />
            </span>
            Owner Workspace
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-[1.65rem]">
            Welcome, <span className="text-emerald">{user?.name}</span>
          </h1>
          <p className="mt-0.5 text-sm text-foreground-muted">
            Manage your listings, track buyer messages, and update your profile.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-3.5 py-2 text-xs font-semibold text-navy">
          <Sparkles size={14} className="text-gold-hover" />
          <span>0% Brokerage</span>
          <span className="text-navy/30">·</span>
          <ShieldCheck size={14} className="text-emerald" />
          <span>Direct Inquiries</span>
        </div>
      </div>
    </motion.div>
  );
}
