"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, KeyRound } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { AuthNav } from "@/components/layout/AuthNav";
import { MAIN_NAV_LINKS } from "@/constants/nav";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<string, typeof Home> = {
  Buy: Home,
  Rent: KeyRound,
  About: Info,
};

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrollDirVisible, setScrollDirVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNearTop, setIsNearTop] = useState(false);
  const [isHoveringNav, setIsHoveringNav] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 24);

        if (y < 48) {
          setScrollDirVisible(true);
        } else if (y > lastScrollY.current + 10) {
          setScrollDirVisible(false);
        } else if (y < lastScrollY.current - 10) {
          setScrollDirVisible(true);
        }

        lastScrollY.current = y;
        rafId = 0;
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 84) {
        setIsNearTop(true);
      } else if (e.clientY > 115) {
        setIsNearTop(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pillRef.current;
    if (!el || reduceMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--nav-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--nav-my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--nav-active", "1");
  };

  const handlePointerLeave = () => {
    pillRef.current?.style.setProperty("--nav-active", "0");
  };

  const showHeader = scrollDirVisible || isNearTop || isHoveringNav;

  return (
    <motion.header
      initial={false}
      animate={{
        y: showHeader ? 0 : -112,
        opacity: showHeader ? 1 : 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.58,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setIsHoveringNav(true)}
      onMouseLeave={() => setIsHoveringNav(false)}
      style={{ pointerEvents: showHeader ? "auto" : "none" }}
      className="fixed inset-x-0 top-3 z-40 px-4 sm:top-5 sm:px-6"
    >
      <Container className="max-w-4xl px-0 sm:px-0 lg:px-0">
        <div
          ref={pillRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={cn(
            "relative flex h-12 items-center justify-between gap-2 overflow-hidden rounded-full border pl-3.5 pr-2 backdrop-blur-xl transition-shadow duration-300",
            "sm:grid sm:h-15 sm:grid-cols-[1fr_auto_1fr] sm:gap-5 sm:pl-5 sm:pr-3",
            isScrolled
              ? "border-navy/10 bg-white/95 shadow-[0_14px_38px_rgba(23,43,77,0.16),inset_0_1px_0_rgba(255,255,255,0.9)]"
              : "border-white/60 bg-white/90 shadow-[0_10px_30px_rgba(23,43,77,0.12),inset_0_1px_0_rgba(255,255,255,0.85)]"
          )}
        >
          {/* Interactive cursor spotlight across the navbar */}
          {!reduceMotion && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: "var(--nav-active, 0)",
                background:
                  "radial-gradient(280px circle at var(--nav-mx, 50%) var(--nav-my, 50%), rgba(15, 118, 110, 0.10), rgba(214, 168, 95, 0.08) 45%, transparent 75%)",
              }}
            />
          )}

          {/* Brand Logo */}
          <Link
            href="/"
            className="group relative z-10 flex items-center gap-2.5 justify-self-start font-bold text-navy"
          >
            <Image
              src="/logo.png"
              alt=""
              width={52}
              height={48}
              className="h-9 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-11"
              priority
            />
            <span className="text-sm tracking-tight sm:text-lg">
              Real<span className="text-emerald">Estate</span>
            </span>
          </Link>

          {/* Interactive Nav Links with gliding pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="relative z-10 hidden items-center gap-1.5 justify-self-center rounded-full bg-slate-100/70 p-1 ring-1 ring-slate-200/70 sm:flex"
          >
            {MAIN_NAV_LINKS.map((link) => {
              const Icon = NAV_ICONS[link.label] ?? Home;
              const isHovered = hoveredHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (pathname === "/" && link.href.startsWith("/#")) {
                      const target = document.getElementById(link.href.slice(2));
                      if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                        window.history.replaceState(null, "", link.href);
                      }
                    }
                  }}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={cn(
                    "group relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    isHovered ? "text-navy" : "text-foreground-muted hover:text-navy"
                  )}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="header-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(23,59,101,0.1)] ring-1 ring-emerald/15"
                    />
                  )}
                  <Icon
                    size={14}
                    className={cn(
                      "relative z-10 transition-all duration-200",
                      isHovered ? "scale-110 text-emerald" : "text-foreground-muted/80"
                    )}
                  />
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Auth + 3D Post Free CTA */}
          <div className="relative z-10 flex items-center justify-center justify-self-end gap-2 sm:gap-3">
            <AuthNav />
          </div>
        </div>
      </Container>
    </motion.header>
  );
}
