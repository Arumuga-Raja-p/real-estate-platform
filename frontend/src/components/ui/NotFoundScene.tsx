"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Home, MapPin, Search } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { HomeBackground } from "@/components/home/HomeBackground";
import { EASE_PREMIUM } from "@/lib/motion";

const QUICK_CITIES = ["Chennai", "Bangalore", "Mumbai", "Hyderabad"] as const;

export function NotFoundScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [pulseCount, setPulseCount] = useState(0);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(py, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const sheenX = useTransform(smoothX, [0, 1], ["10%", "90%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["10%", "90%"]);
  const cardSheen = useMotionTemplate`radial-gradient(360px circle at ${sheenX} ${sheenY}, rgba(15, 118, 110, 0.12), rgba(214, 168, 95, 0.08) 45%, transparent 72%)`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === "touch") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    py.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-4 py-12 sm:px-6"
    >
      <HomeBackground />

      <div className="relative z-10 w-full max-w-2xl [perspective:1200px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          style={
            reduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative overflow-hidden rounded-[2.25rem] border-[6px] border-white bg-card/90 p-8 text-center shadow-[0_30px_80px_-20px_rgba(23,59,101,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-border/70 backdrop-blur-xl sm:p-12"
        >
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: cardSheen }}
            />
          )}

          {/* Top status pill */}
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-3.5 py-1 text-xs font-semibold text-emerald">
            <Compass className="size-3.5 animate-spin" style={{ animationDuration: "8s" }} />
            <span>404 · Address Not Found</span>
          </div>

          {/* Interactive 3D 404 Sculpture */}
          <motion.button
            type="button"
            onClick={() => setPulseCount((c) => c + 1)}
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            aria-label="Interactive 3D 404 emblem"
            className="relative z-10 mx-auto my-6 flex cursor-pointer items-center justify-center gap-2 sm:gap-4"
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="bg-gradient-to-b from-navy via-navy to-emerald bg-clip-text text-[5.5rem] font-extrabold leading-none tracking-tighter text-transparent drop-shadow-[0_12px_20px_rgba(23,59,101,0.22)] sm:text-[7.5rem]">
              4
            </span>

            <motion.div
              key={pulseCount}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      rotateY: [0, 360],
                      y: [0, -8, 0],
                    }
              }
              transition={{
                rotateY: { duration: 1.1, ease: EASE_PREMIUM },
                y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative flex size-22 items-center justify-center rounded-3xl border-[4px] border-white bg-gradient-to-br from-navy via-navy to-emerald text-white shadow-[0_18px_36px_-10px_rgba(15,118,110,0.55),0_6px_0_#0c4a46] sm:size-28"
            >
              <Home className="size-10 text-gold sm:size-12" strokeWidth={2.1} />
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border-2 border-white bg-gold text-xs font-extrabold text-navy shadow-md"
              >
                ?
              </span>
            </motion.div>

            <span className="bg-gradient-to-b from-navy via-emerald to-gold bg-clip-text text-[5.5rem] font-extrabold leading-none tracking-tighter text-transparent drop-shadow-[0_12px_20px_rgba(23,59,101,0.22)] sm:text-[7.5rem]">
              4
            </span>
          </motion.button>

          <h1 className="relative z-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            This property isn&apos;t on our map
          </h1>
          <p className="relative z-10 mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-foreground-muted sm:text-base">
            The listing or page you&apos;re looking for may have moved, been sold, or the URL might
            have a typo.
          </p>

          {/* 3D Action Buttons */}
          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-b from-[#149187] to-emerald px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_0_#094b46,0_12px_24px_-8px_rgba(15,118,110,0.55)] transition-all hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5"
            >
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>

            <Link
              href="/properties"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-semibold text-navy shadow-[0_4px_0_#e2e8f0,0_10px_20px_-8px_rgba(23,59,101,0.16)] transition-all hover:-translate-y-0.5 hover:border-emerald/50 hover:text-emerald active:translate-y-0.5"
            >
              <Search className="size-4" />
              Browse Properties
            </Link>
          </div>

          {/* Quick city shortcuts */}
          <div className="relative z-10 mt-7 border-t border-border/70 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
              Popular locations
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              {QUICK_CITIES.map((city) => (
                <Link
                  key={city}
                  href={`/properties?city=${encodeURIComponent(city)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background-subtle px-3 py-1 text-xs font-medium text-foreground-muted transition-all hover:-translate-y-0.5 hover:border-emerald/40 hover:bg-emerald/5 hover:text-emerald"
                >
                  <MapPin className="size-3 text-emerald" />
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
