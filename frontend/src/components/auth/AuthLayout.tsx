"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Building2, KeyRound, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { HomeBackground } from "@/components/home/HomeBackground";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const AUTH_TABS = [
  { label: "Log in", href: "/login", icon: KeyRound },
  { label: "Sign up", href: "/register", icon: Sparkles },
] as const;

const TRUST_BADGES = [
  { label: "Zero brokerage", icon: BadgeCheck },
  { label: "Verified owners", icon: ShieldCheck },
  { label: "Direct inquiries", icon: Zap },
] as const;

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const isRegister = pathname?.startsWith("/register");

  return (
    <div className="relative isolate flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14">
      <HomeBackground />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: DURATION.slow, ease: EASE_PREMIUM }}
        className="relative z-10 flex w-full max-w-[460px] flex-col items-center gap-5"
      >
        {/* Main centered auth card matching the home blueprint-frame aesthetic */}
        <div className="w-full rounded-[2rem] border-[6px] border-white bg-card/95 p-6 shadow-[0_24px_64px_-20px_rgba(23,59,101,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-border/70 backdrop-blur-md sm:p-8">
          {/* Interactive animated brand emblem + mode switcher */}
          <div className="mb-6 flex flex-col items-center gap-4 text-center">
            <motion.div
              whileHover={reduceMotion ? undefined : { rotate: [0, -6, 6, 0], scale: 1.06 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy via-navy to-emerald text-white shadow-[0_12px_24px_-8px_rgba(15,118,110,0.45)] ring-4 ring-emerald/10"
            >
              {isRegister ? (
                <Building2 className="size-6" strokeWidth={2} />
              ) : (
                <KeyRound className="size-6" strokeWidth={2} />
              )}
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-gold text-navy shadow-sm ring-2 ring-white"
              >
                <Sparkles className="size-3" strokeWidth={2.5} />
              </span>
            </motion.div>

            {/* Segmented Log in / Sign up pill with shared spring indicator */}
            <nav
              aria-label="Authentication mode"
              className="grid w-full max-w-[260px] grid-cols-2 rounded-full border border-border/80 bg-background-subtle p-1"
            >
              {AUTH_TABS.map((tab) => {
                const active = tab.href === "/register" ? isRegister : !isRegister;
                const Icon = tab.icon;
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={cn(
                      "relative flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                      active ? "text-white" : "text-foreground-muted hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="auth-mode-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-navy to-emerald shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 size-3.5" strokeWidth={2.2} />
                    <span className="relative z-10">{tab.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem]">
                {title}
              </h1>
              {subtitle && <p className="text-sm text-foreground-muted">{subtitle}</p>}
            </div>
          </div>

          {children}
        </div>

        {/* Interactive trust micro-strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {TRUST_BADGES.map(({ label, icon: Icon }) => (
            <motion.div
              key={label}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2, ease: EASE_PREMIUM }}
              className="flex items-center gap-1.5 rounded-full border border-border/80 bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground-muted shadow-xs backdrop-blur-sm transition-colors hover:border-emerald/40 hover:text-foreground"
            >
              <Icon className="size-3.5 text-emerald" strokeWidth={2.2} />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
