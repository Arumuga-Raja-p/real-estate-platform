"use client";

import * as React from "react";
import Image from "next/image";
import createGlobe, { type Globe } from "cobe";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlobeTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  image: string;
  rating: number;
  tone?: 1 | 2 | 3 | 4 | 5;
}

export interface TestimonialGlobeProps {
  items: GlobeTestimonial[];
  eyebrow?: string;
  heading?: React.ReactNode;
  stats?: Array<{ value: string; label: string; star?: boolean }>;
  autoplay?: boolean;
  interval?: number;
  action?: React.ReactNode;
  active?: number;
  onActiveChange?: (index: number) => void;
  className?: string;
}

const TONE_RINGS: Record<number, string> = {
  1: "#0f766e", // emerald
  2: "#173b65", // navy
  3: "#d6a85f", // gold
  4: "#0284c7", // sky
  5: "#e11d48", // rose
};

const GLOBE_RADIUS = 0.8;
const GLOBE_SCALE = 1;

function latLngToVec(lat: number, lng: number): [number, number, number] {
  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180 - Math.PI;
  const cosLat = Math.cos(latRad);
  return [
    -cosLat * Math.cos(lngRad),
    Math.sin(latRad),
    cosLat * Math.sin(lngRad),
  ];
}

function projectPoint(
  vec: [number, number, number],
  phi: number,
  theta: number,
) {
  const r = Math.cos(theta);
  const a = Math.cos(phi);
  const o = Math.sin(theta);
  const i = Math.sin(phi);
  const x = a * vec[0] + i * vec[2];
  const y = i * o * vec[0] + r * vec[1] - a * o * vec[2];
  const z = -i * r * vec[0] + o * vec[1] + a * r * vec[2];
  return {
    nx: (x * GLOBE_RADIUS * GLOBE_SCALE + 1) / 2,
    ny: (-y * GLOBE_RADIUS * GLOBE_SCALE + 1) / 2,
    z,
  };
}

function targetAnglesFor(lat: number, lng: number) {
  const phi = 1.5 * Math.PI - (lng * Math.PI) / 180;
  const theta = Math.max(-0.35, Math.min(0.45, ((lat * Math.PI) / 180) * 0.55));
  return { phi, theta };
}

function shortestAngleDiff(from: number, to: number) {
  return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}

export function TestimonialGlobe({
  items,
  eyebrow = "Verified owner reviews",
  heading = "What our owners & buyers say, from where they say it.",
  stats,
  autoplay = true,
  interval = 3400,
  action,
  active: controlledActive,
  onActiveChange,
  className,
}: TestimonialGlobeProps) {
  const [uncontrolledActive, setUncontrolledActive] = React.useState(0);
  const activeIndex = controlledActive ?? uncontrolledActive;

  const setActiveIndex = React.useCallback(
    (next: number | ((prev: number) => number)) => {
      const resolved =
        typeof next === "function" ? next(activeIndex) : next;
      const wrapped = ((resolved % items.length) + items.length) % items.length;
      if (controlledActive === undefined) {
        setUncontrolledActive(wrapped);
      }
      onActiveChange?.(wrapped);
    },
    [activeIndex, controlledActive, items.length, onActiveChange],
  );

  const [isPaused, setIsPaused] = React.useState(false);
  const [isHoveredPin, setIsHoveredPin] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const reduceMotion = useReducedMotion();

  const sectionRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const globeBoxRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const cardRef = React.useRef<HTMLElement>(null);
  const pinRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const lineRef = React.useRef<SVGLineElement>(null);
  const lineDotRef = React.useRef<SVGCircleElement>(null);

  const initialTarget = targetAnglesFor(
    items[0]?.lat ?? 13.08,
    items[0]?.lng ?? 80.27,
  );
  const phiRef = React.useRef(initialTarget.phi);
  const thetaRef = React.useRef(initialTarget.theta);
  const targetPhiRef = React.useRef<number | null>(null);
  const targetThetaRef = React.useRef<number | null>(null);
  const velocityRef = React.useRef({ vx: 0, vy: 0 });
  const dragRef = React.useRef({ active: false, x: 0, y: 0 });
  const touchSwipeRef = React.useRef<number | null>(null);
  const activeRef = React.useRef(activeIndex);

  React.useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  const focusItemOnGlobe = React.useCallback(
    (index: number) => {
      const item = items[index];
      if (!item) return;
      const target = targetAnglesFor(item.lat, item.lng);
      targetPhiRef.current = target.phi;
      targetThetaRef.current = target.theta;
      velocityRef.current = { vx: 0, vy: 0 };
    },
    [items],
  );

  // Auto-advance reviews while visible & unpaused
  React.useEffect(() => {
    if (!autoplay || isPaused || isHoveredPin || isDragging || reduceMotion || items.length <= 1) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % items.length;
        focusItemOnGlobe(next);
        return next;
      });
    }, interval);
    return () => window.clearInterval(id);
  }, [
    autoplay,
    isPaused,
    isHoveredPin,
    isDragging,
    reduceMotion,
    interval,
    items.length,
    setActiveIndex,
    focusItemOnGlobe,
  ]);

  // Initialize cobe WebGL globe & rAF projection loop
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const globeBox = globeBoxRef.current;
    if (!canvas || !globeBox) return;

    let size = globeBox.clientWidth || 420;
    let globe: Globe | null = null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 0,
        diffuse: 1.25,
        mapSamples: 14000,
        mapBrightness: 6,
        mapBaseBrightness: 0.05,
        baseColor: [0.96, 0.97, 0.99],
        markerColor: [0.06, 0.46, 0.43],
        glowColor: [0.91, 0.95, 0.98],
        markers: [],
        scale: GLOBE_SCALE,
        offset: [0, 0],
      });
    } catch {
      canvas.style.display = "none";
    }

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextSize = Math.round(entry.contentRect.width);
      if (nextSize > 0 && nextSize !== size) {
        size = nextSize;
        globe?.update({ width: size * dpr, height: size * dpr });
      }
    });
    ro.observe(globeBox);

    const itemVectors = items.map((item) => latLngToVec(item.lat, item.lng));
    let raf = 0;

    const tick = () => {
      if (!dragRef.current.active) {
        if (targetPhiRef.current !== null && targetThetaRef.current !== null) {
          const dPhi = shortestAngleDiff(phiRef.current, targetPhiRef.current);
          const dTheta = targetThetaRef.current - thetaRef.current;
          phiRef.current += dPhi * 0.085;
          thetaRef.current += dTheta * 0.085;
          if (Math.abs(dPhi) < 0.002 && Math.abs(dTheta) < 0.002) {
            phiRef.current = targetPhiRef.current;
            thetaRef.current = targetThetaRef.current;
            targetPhiRef.current = null;
            targetThetaRef.current = null;
          }
        } else if (
          Math.abs(velocityRef.current.vx) > 0.0002 ||
          Math.abs(velocityRef.current.vy) > 0.0002
        ) {
          phiRef.current += velocityRef.current.vx;
          thetaRef.current = Math.max(
            -0.65,
            Math.min(0.65, thetaRef.current + velocityRef.current.vy),
          );
          velocityRef.current.vx *= 0.94;
          velocityRef.current.vy *= 0.92;
        } else if (!isPaused && !isHoveredPin && !reduceMotion) {
          phiRef.current += 0.0022;
        }
      }

      globe?.update({ phi: phiRef.current, theta: thetaRef.current });

      let activePinX = 0;
      let activePinY = 0;
      let activePinZ = -1;

      itemVectors.forEach((vec, idx) => {
        const pinEl = pinRefs.current[idx];
        if (!pinEl) return;
        const proj = projectPoint(vec, phiRef.current, thetaRef.current);
        const px = proj.nx * size;
        const py = proj.ny * size;
        const isCurrent = idx === activeRef.current;

        const frontFade = Math.max(0, Math.min(1, (proj.z + 0.08) / 0.28));
        const pinScale = (0.65 + 0.35 * frontFade) * (isCurrent ? 1.14 : 1);

        pinEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${pinScale.toFixed(3)})`;
        pinEl.style.opacity = frontFade.toFixed(3);
        pinEl.style.zIndex = String(Math.round(100 + proj.z * 50) + (isCurrent ? 25 : 0));
        pinEl.style.pointerEvents = proj.z > 0.02 ? "auto" : "none";

        if (isCurrent) {
          activePinX = px;
          activePinY = py;
          activePinZ = proj.z;
        }
      });

      // Update desktop SVG leader line from active pin to card border
      const lineEl = lineRef.current;
      const dotEl = lineDotRef.current;
      const stageEl = stageRef.current;
      const cardEl = cardRef.current;

      if (lineEl && dotEl && stageEl && cardEl) {
        const stageRect = stageEl.getBoundingClientRect();
        const globeRect = globeBox.getBoundingClientRect();
        const cardRect = cardEl.getBoundingClientRect();

        if (stageRect.width >= 900 && activePinZ > 0.08) {
          const x1 = globeRect.left - stageRect.left + activePinX + 24;
          const y1 = globeRect.top - stageRect.top + activePinY;
          const x2 = cardRect.left - stageRect.left;
          const y2 = cardRect.top - stageRect.top + 48;

          if (x2 > x1 + 12) {
            const op = Math.min(1, (activePinZ - 0.08) / 0.25);
            lineEl.setAttribute("x1", x1.toFixed(1));
            lineEl.setAttribute("y1", y1.toFixed(1));
            lineEl.setAttribute("x2", x2.toFixed(1));
            lineEl.setAttribute("y2", y2.toFixed(1));
            lineEl.style.opacity = op.toFixed(3);

            dotEl.setAttribute("cx", x2.toFixed(1));
            dotEl.setAttribute("cy", y2.toFixed(1));
            dotEl.style.opacity = op.toFixed(3);
          } else {
            lineEl.style.opacity = "0";
            dotEl.style.opacity = "0";
          }
        } else {
          lineEl.style.opacity = "0";
          dotEl.style.opacity = "0";
        }
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      globe?.destroy();
    };
  }, [items, isPaused, isHoveredPin, reduceMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    targetPhiRef.current = null;
    targetThetaRef.current = null;
    velocityRef.current = { vx: 0, vy: 0 };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    const vx = dx * 0.0065;
    const vy = dy * 0.0045;
    phiRef.current += vx;
    thetaRef.current = Math.max(-0.65, Math.min(0.65, thetaRef.current + vy));
    velocityRef.current = { vx, vy };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const stepReview = (dir: 1 | -1) => {
    const next = (activeIndex + dir + items.length) % items.length;
    setActiveIndex(next);
    focusItemOnGlobe(next);
  };

  const current = items[activeIndex];
  const currentToneColor = TONE_RINGS[current?.tone ?? 1] ?? "#0f766e";

  const computedStats = stats ?? [
    { value: String(items.length), label: "reviews" },
    {
      value: (
        items.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, items.length)
      ).toFixed(1),
      label: "average",
      star: true,
    },
    {
      value: String(new Set(items.map((r) => r.city)).size),
      label: "cities",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={cn("relative w-full overflow-hidden py-4", className)}
    >
      <div
        ref={stageRef}
        className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(320px,430px)_1fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-6"
      >
        {/* Desktop SVG leader line connecting active pin to review card */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
        >
          <line
            ref={lineRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="var(--border)"
            strokeWidth="1.25"
            style={{ opacity: 0, transition: "opacity 0.25s ease" }}
          />
          <circle
            ref={lineDotRef}
            cx="0"
            cy="0"
            r="3.5"
            fill="var(--card)"
            stroke="var(--foreground-muted)"
            strokeWidth="1.25"
            style={{ opacity: 0, transition: "opacity 0.25s ease" }}
          />
        </svg>

        {/* Header, Stats + CTA (Row 1 on mobile, Top-Right on desktop) */}
        <div className="flex flex-col items-center text-center lg:col-start-2 lg:row-start-1 lg:items-start lg:self-end lg:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
            {eyebrow}
          </span>

          <h2 className="mt-2.5 max-w-xl text-balance text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[2.75rem]">
            {heading}
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {computedStats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-1.5">
                  <dd className="inline-flex items-center gap-1 font-bold text-navy tabular-nums">
                    {stat.star && (
                      <Star size={14} className="fill-gold text-gold" />
                    )}
                    {stat.value}
                  </dd>
                  <dt className="text-foreground-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
            {action}
          </div>
        </div>

        {/* Interactive 3D Globe + Projected Avatar Pins (Row 2 on mobile, Left column spanning both rows on desktop) */}
        <div className="relative flex flex-col items-center lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div
            ref={globeBoxRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              "relative aspect-square w-full max-w-[320px] select-none touch-none sm:max-w-[380px] lg:max-w-[430px]",
              isDragging ? "cursor-grabbing" : "cursor-grab",
            )}
            aria-label="Interactive globe of verified property reviews"
          >
            {/* Subtle atmospheric halo / WebGL fallback sphere behind canvas */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-10 rounded-full border border-border/30 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.9),rgba(226,232,240,0.5)_65%,rgba(15,118,110,0.08)_100%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(15,118,110,0.08)_0%,rgba(23,59,101,0.04)_55%,transparent_75%)] blur-xl"
            />

            <canvas
              ref={canvasRef}
              className="relative z-[1] h-full w-full"
            />

            {/* Projected 3D avatar pins */}
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              const ringColor = TONE_RINGS[item.tone ?? ((idx % 5) + 1)] ?? "#0f766e";

              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    pinRefs.current[idx] = el;
                  }}
                  type="button"
                  tabIndex={isCurrent ? 0 : -1}
                  aria-label={`Show the review from ${item.name}, ${item.city}`}
                  onMouseEnter={() => {
                    setIsHoveredPin(true);
                    setActiveIndex(idx);
                  }}
                  onMouseLeave={() => setIsHoveredPin(false)}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPaused(true);
                    focusItemOnGlobe(idx);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                      setIsPaused(true);
                      focusItemOnGlobe(idx);
                    }
                  }}
                  className={cn(
                    "absolute left-0 top-0 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white p-[2.5px] shadow-md transition-shadow outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-emerald sm:size-11",
                    isCurrent && "shadow-lg",
                  )}
                  style={{
                    boxShadow: isCurrent
                      ? `0 0 0 2.5px ${ringColor}, 0 8px 20px rgba(23, 43, 77, 0.22)`
                      : `0 0 0 2px ${ringColor}, 0 4px 12px rgba(23, 43, 77, 0.14)`,
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-background-subtle">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-foreground-muted">
            <span>Drag globe to explore</span>
            <span aria-hidden>·</span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-foreground transition-colors hover:bg-background-subtle"
            >
              {isPaused ? <Play size={10} /> : <Pause size={10} />}
              {isPaused ? "Resume spin" : "Auto-rotating"}
            </button>
          </div>
        </div>

        {/* Active Testimonial Card (Row 3 on mobile, Bottom-Right on desktop) */}
        {current && (
          <figure
            ref={cardRef}
            aria-live="polite"
            onTouchStart={(e) => {
              touchSwipeRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchSwipeRef.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchSwipeRef.current;
              touchSwipeRef.current = null;
              if (dx < -40) stepReview(1);
              else if (dx > 40) stepReview(-1);
            }}
            className="relative z-10 mx-auto w-full max-w-[544px] touch-pan-y rounded-2xl border border-border bg-card p-6 text-left shadow-sm transition-shadow hover:shadow-md lg:col-start-2 lg:row-start-2 lg:mx-0 lg:self-start"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="font-serif text-3xl leading-none text-emerald/35"
                >
                  &ldquo;
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Rated ${current.rating} out of 5`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < current.rating
                          ? "fill-gold text-gold"
                          : "fill-border text-border"
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => stepReview(-1)}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:bg-background-subtle hover:text-navy"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="min-w-[44px] text-center text-xs font-medium text-foreground-muted tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => stepReview(1)}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border text-foreground-muted transition-colors hover:bg-background-subtle hover:text-navy"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <blockquote className="mt-3 min-h-[84px] text-pretty text-base leading-7 text-foreground sm:text-[17px]">
              {current.quote}
            </blockquote>

            <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-border/60 pt-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="relative size-10 shrink-0 overflow-hidden rounded-full bg-background-subtle"
                  style={{ boxShadow: `0 0 0 2px ${currentToneColor}` }}
                >
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {current.name}
                  </p>
                  <p className="truncate text-xs text-foreground-muted">
                    {current.role} · {current.location}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-xs font-semibold text-foreground">
                  {current.city}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-foreground-muted">
                  {current.country}
                </p>
              </div>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
