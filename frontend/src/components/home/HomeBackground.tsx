"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const GRID_MAJOR_SVG = `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 64 0 L 0 0 0 64' fill='none' stroke='%23173b65' stroke-opacity='0.055' stroke-width='1'/%3E%3Cpath d='M 16 0 L 16 64 M 32 0 L 32 64 M 48 0 L 48 64 M 0 16 L 64 16 M 0 32 L 64 32 M 0 48 L 64 48' fill='none' stroke='%23173b65' stroke-opacity='0.025' stroke-width='0.75'/%3E%3Ccircle cx='0' cy='0' r='1.25' fill='%23173b65' fill-opacity='0.14'/%3E%3C/svg%3E")`;

const GRID_HIGHLIGHT_SVG = `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 64 0 L 0 0 0 64' fill='none' stroke='%230f766e' stroke-opacity='0.22' stroke-width='1'/%3E%3Cpath d='M 16 0 L 16 64 M 32 0 L 32 64 M 48 0 L 48 64 M 0 16 L 64 16 M 0 32 L 64 32 M 0 48 L 64 48' fill='none' stroke='%230f766e' stroke-opacity='0.08' stroke-width='0.75'/%3E%3Ccircle cx='0' cy='0' r='1.5' fill='%23d6a85f' fill-opacity='0.45'/%3E%3C/svg%3E")`;

export function HomeBackground() {
  const reduceMotion = useReducedMotion();

  // Pointer coordinates in viewport space (smoothly damped for GPU-only updates)
  const rawX = useMotionValue(-1000);
  const rawY = useMotionValue(-1000);
  const mouseX = useSpring(rawX, { stiffness: 220, damping: 32, mass: 0.5 });
  const mouseY = useSpring(rawY, { stiffness: 220, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (reduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const handlePointerLeave = () => {
      rawX.set(-1000);
      rawY.set(-1000);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [rawX, rawY, reduceMotion]);

  // Scroll-linked ambient orb drift so the background feels alive even without cursor movement
  const { scrollYProgress } = useScroll();
  const orbTopY = useTransform(scrollYProgress, [0, 1], ["4%", "26%"]);
  const orbMidY = useTransform(scrollYProgress, [0, 1], ["38%", "62%"]);
  const orbLowY = useTransform(scrollYProgress, [0, 1], ["78%", "52%"]);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(15, 118, 110, 0.085), rgba(214, 168, 95, 0.05) 42%, transparent 72%)`;
  const gridMask = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black 0%, rgba(0, 0, 0, 0.45) 45%, transparent 75%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-background via-[#f8fafc]/75 to-background"
    >
      {/* Base architectural blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: GRID_MAJOR_SVG,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Interactive cursor-illuminated blueprint grid & soft radial glow */}
      {!reduceMotion && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: GRID_HIGHLIGHT_SVG,
              backgroundSize: "64px 64px",
              maskImage: gridMask,
              WebkitMaskImage: gridMask,
            }}
          />
          <motion.div
            className="absolute inset-0"
            style={{ background: spotlightBg }}
          />
        </>
      )}

      {/* Scroll-linked ambient brand orbs (navy / emerald / gold) */}
      <motion.div
        className="absolute -left-32 h-[420px] w-[420px] rounded-full bg-emerald/[0.06] blur-3xl sm:h-[540px] sm:w-[540px]"
        style={{ top: reduceMotion ? "8%" : orbTopY }}
      />
      <motion.div
        className="absolute -right-32 h-[400px] w-[400px] rounded-full bg-gold/[0.08] blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{ top: reduceMotion ? "44%" : orbMidY }}
      />
      <motion.div
        className="absolute left-1/3 h-[360px] w-[360px] rounded-full bg-navy/[0.05] blur-3xl sm:h-[480px] sm:w-[480px]"
        style={{ top: reduceMotion ? "76%" : orbLowY }}
      />
    </div>
  );
}
