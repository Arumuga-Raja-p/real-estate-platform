"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { Reveal } from "@/components/motion/Reveal";
import { FooterNewsletter } from "@/components/layout/FooterNewsletter";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { SOCIAL_ICONS } from "@/components/layout/SocialIcons";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import { fadeUp } from "@/lib/motion";

const EXPLORE_LINKS = [
  { label: "Buy a home", href: "/properties?purpose=buy" },
  { label: "Rent a home", href: "/properties?purpose=rent" },
  { label: "Post a property", href: "/create-property" },
  { label: "Your dashboard", href: "/dashboard" },
];

const COMPANY_LINKS = [
  { label: "About us", href: "/#why-choose-us" },
  { label: "Privacy policy", href: "/privacy" },
];

const TRENDING_CITIES = ["Chennai", "Bengaluru", "Mumbai", "Hyderabad", "Delhi"] as const;

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: SOCIAL_ICONS.facebook },
  { label: "Instagram", href: "#", icon: SOCIAL_ICONS.instagram },
  { label: "Twitter / X", href: "#", icon: SOCIAL_ICONS.twitter },
  { label: "LinkedIn", href: "#", icon: SOCIAL_ICONS.linkedin },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors duration-200 hover:text-gold"
    >
      <span className="relative">
        {label}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
      </span>
      <ArrowUpRight
        size={13}
        className="opacity-0 -translate-x-1 translate-y-0.5 text-gold transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      />
    </Link>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { openModal } = useCreatePropertyModal();
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--ft-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--ft-my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--ft-active", "1");

    const wm = wordmarkRef.current;
    if (wm) {
      const wmRect = wm.getBoundingClientRect();
      wm.style.setProperty("--wm-mx", `${e.clientX - wmRect.left}px`);
      wm.style.setProperty("--wm-my", `${e.clientY - wmRect.top}px`);
    }
  };

  const handlePointerLeave = () => {
    footerRef.current?.style.setProperty("--ft-active", "0");
  };

  async function copyValue(key: "email" | "phone", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  return (
    <footer
      ref={footerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mt-auto overflow-hidden border-t border-white/10 bg-navy text-white"
    >
      {/* Top animated gold-emerald hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/75 to-transparent"
      />

      {/* Architectural dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Interactive cursor spotlight illuminating the footer */}
      {!reduceMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: "var(--ft-active, 0)",
            background:
              "radial-gradient(520px circle at var(--ft-mx, 50%) var(--ft-my, 50%), rgba(214, 168, 95, 0.13), rgba(15, 118, 110, 0.14) 45%, transparent 75%)",
          }}
        />
      )}

      {/* Ambient corner orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-emerald/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-24 size-80 rounded-full bg-gold/12 blur-3xl"
      />

      <Container className="relative z-10 pb-8 pt-14 sm:pt-16">
        <Reveal variants={fadeUp}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1.05fr_1.35fr]">
            {/* Col 1: Brand + Trending Cities Quick-Jump + Social Dock */}
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-white">
                <Image src="/logo.png" alt="" width={54} height={48} className="h-11 w-auto sm:h-12" />
                <span className="text-xl tracking-tight">
                  Real<span className="text-gold">Estate</span>
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
                Buy, rent, and sell property directly with verified owners. Zero brokerage, always.
              </p>

              {/* Interactive Trending Cities Quick-Jump */}
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  <Sparkles size={11} className="text-gold" />
                  Quick jump by city
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TRENDING_CITIES.map((city) => (
                    <Link
                      key={city}
                      href={`/properties?city=${encodeURIComponent(city)}`}
                      className="group inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/15 hover:text-gold"
                    >
                      <MapPin size={11} className="text-emerald-300 transition-colors group-hover:text-gold" />
                      {city}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Interactive Social Dock */}
              <div className="mt-6 flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white/70 transition-all duration-200 hover:-translate-y-1 hover:border-gold/60 hover:bg-gold/15 hover:text-gold hover:shadow-[0_6px_16px_rgba(214,168,95,0.2)]"
                  >
                    <social.icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Explore */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Explore</p>
              <nav aria-label="Explore" className="mt-4 flex flex-col gap-3">
                {EXPLORE_LINKS.map((link) =>
                  link.href === "/create-property" ? (
                    <button
                      key={link.href}
                      type="button"
                      onClick={openModal}
                      className="group inline-flex w-fit cursor-pointer items-center gap-1 text-sm text-white/70 transition-colors duration-200 hover:text-gold"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                      </span>
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 -translate-x-1 translate-y-0.5 text-gold transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    </button>
                  ) : (
                    <FooterLink key={link.href} {...link} />
                  )
                )}
              </nav>
            </div>

            {/* Col 3: Company & Click-to-Copy Contact */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Company &amp; Support</p>
              <nav aria-label="Company" className="mt-4 flex flex-col gap-3">
                {COMPANY_LINKS.map((link) => (
                  <FooterLink key={link.href} {...link} />
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-2 text-xs text-white/70">
                <button
                  type="button"
                  onClick={() => copyValue("email", "hello@realestate.app")}
                  className="group flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 transition-all hover:border-gold/40 hover:bg-white/[0.08] hover:text-gold"
                  title="Click to copy email"
                >
                  <Mail size={13} className="text-gold" />
                  <span>hello@realestate.app</span>
                  {copiedKey === "email" ? (
                    <span className="inline-flex items-center gap-0.5 rounded bg-emerald/25 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <Check size={10} /> Copied
                    </span>
                  ) : (
                    <Copy size={11} className="opacity-45 transition-opacity group-hover:opacity-100" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue("phone", "+1 (000) 000-0000")}
                  className="group flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 transition-all hover:border-gold/40 hover:bg-white/[0.08] hover:text-gold"
                  title="Click to copy phone"
                >
                  <Phone size={13} className="text-emerald-300" />
                  <span>+1 (000) 000-0000</span>
                  {copiedKey === "phone" ? (
                    <span className="inline-flex items-center gap-0.5 rounded bg-emerald/25 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <Check size={10} /> Copied
                    </span>
                  ) : (
                    <Copy size={11} className="opacity-45 transition-opacity group-hover:opacity-100" />
                  )}
                </button>

                <span className="mt-1 flex items-center gap-2 px-0.5 text-white/50">
                  <MapPin size={13} />
                  Remote-first, worldwide
                </span>
              </div>
            </div>

            {/* Col 4: Interactive Smart Property Alerts */}
            <FooterNewsletter />
          </div>
        </Reveal>

        {/* Trendy Oversized Cursor-Reactive Wordmark */}
        <div
          ref={wordmarkRef}
          aria-hidden
          className="relative mt-12 select-none overflow-hidden border-t border-white/10 pt-8 text-center"
        >
          <p className="text-[clamp(3.25rem,13vw,9.5rem)] font-extrabold leading-[0.88] tracking-tighter text-white/[0.04]">
            RealEstate
          </p>
          {!reduceMotion && (
            <>
              {/* Continuous left-to-right & right-to-left glowing sweep */}
              <motion.p
                className="pointer-events-none absolute inset-x-0 top-8 bg-clip-text text-[clamp(3.25rem,13vw,9.5rem)] font-extrabold leading-[0.88] tracking-tighter text-transparent drop-shadow-[0_0_24px_rgba(214,168,95,0.2)]"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, transparent 22%, rgba(214, 168, 95, 0.85) 45%, rgba(110, 231, 183, 0.95) 50%, rgba(214, 168, 95, 0.85) 55%, transparent 78%)",
                  backgroundSize: "240% 100%",
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
              >
                RealEstate
              </motion.p>

              {/* Extra cursor-reactive spotlight on hover */}
              <p
                className="pointer-events-none absolute inset-x-0 top-8 bg-gradient-to-r from-gold via-emerald-300 to-gold bg-clip-text text-[clamp(3.25rem,13vw,9.5rem)] font-extrabold leading-[0.88] tracking-tighter text-transparent transition-opacity duration-300"
                style={{
                  opacity: "var(--ft-active, 0)",
                  maskImage:
                    "radial-gradient(240px circle at var(--wm-mx, 50%) var(--wm-my, 50%), #000 0%, transparent 75%)",
                  WebkitMaskImage:
                    "radial-gradient(240px circle at var(--wm-mx, 50%) var(--wm-my, 50%), #000 0%, transparent 75%)",
                }}
              >
                RealEstate
              </p>
            </>
          )}
        </div>

        {/* Bottom Status + Copyright + Scroll to Top Pill */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/15 px-3 py-1 text-[11px] font-medium text-emerald-200">
              <span className="relative flex size-2">
                {!reduceMotion && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              Zero Brokerage · Direct Owner Platform
            </span>
            <p>
              &copy; <CopyrightYear /> RealEstate. All rights reserved.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-gold/50 hover:bg-gold/15 hover:text-gold"
          >
            Back to top
            <ArrowUp size={13} />
          </motion.button>
        </div>
      </Container>

      <BackToTopButton />
    </footer>
  );
}
