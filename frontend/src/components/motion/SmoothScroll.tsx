"use client";

import { useEffect } from "react";

/**
 * Provides slow, silky inertia wheel scrolling on the home page while
 * preserving native scrolling inside modals, dropdowns, and reduced-motion mode.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch devices already have native momentum scrolling
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let isTicking = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (val: number) => Math.max(0, Math.min(val, maxScroll()));

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
        isTicking = false;
        rafId = 0;
        return;
      }

      currentY += diff * 0.11;
      window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;

      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          '[data-slot="dialog-content"], .custom-scrollbar, [role="listbox"], [role="menu"], [data-slot="select-content"]'
        )
      ) {
        return;
      }

      e.preventDefault();

      if (!isTicking) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      // Balanced wheel delta for a responsive, medium-speed smooth scroll
      targetY = clamp(targetY + e.deltaY * 0.9);

      if (!isTicking) {
        isTicking = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      // Keep synced if user drags scrollbar or triggers programmatic smooth scroll
      if (!isTicking) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
