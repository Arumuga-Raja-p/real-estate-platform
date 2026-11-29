"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { LiquidMetalBorder } from "@/components/ui/liquid-metal-button";
import { CATEGORY_IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

const CATEGORIES: { label: string; href: string; image: string }[] = [
  { label: "Apartments", href: "/properties?propertyType=APARTMENT", image: CATEGORY_IMAGES.APARTMENT },
  { label: "Villas", href: "/properties?propertyType=VILLA", image: CATEGORY_IMAGES.VILLA },
  {
    label: "Independent Houses",
    href: "/properties?propertyType=INDEPENDENT_HOUSE",
    image: CATEGORY_IMAGES.INDEPENDENT_HOUSE,
  },
  { label: "Plots", href: "/properties?propertyType=PLOT", image: CATEGORY_IMAGES.PLOT },
  { label: "Commercial", href: "/properties?propertyType=COMMERCIAL", image: CATEGORY_IMAGES.COMMERCIAL },
];

function CategoryTileCard({
  category,
  index,
  reduceMotion,
}: {
  category: (typeof CATEGORIES)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const smoothX = useSpring(px, { stiffness: 260, damping: 22 });
  const smoothY = useSpring(py, { stiffness: 260, damping: 22 });
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const sheenBg = useMotionTemplate`radial-gradient(220px circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.22), transparent 65%)`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    py.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  // Offset from center card (index 2): -2, -1, 0, +1, +2
  // Negative offset cards start shifted right (toward center) and burst left;
  // Positive offset cards start shifted left (toward center) and burst right.
  const offset = index - 2;
  const distFromCenter = Math.abs(offset);
  const initialX = `${-offset * 95}%`;
  const initialRotate = offset * -3;

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              x: initialX,
              scale: 0.82,
              rotate: initialRotate,
            }
      }
      animate={{
        opacity: 1,
        x: "0%",
        scale: 1,
        rotate: 0,
      }}
      transition={{
        duration: 0.45,
        delay: 0.04 + distFromCenter * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              zIndex: 5 - distFromCenter,
            }
      }
      className={cn(
        "[perspective:900px]",
        index === CATEGORIES.length - 1 && "col-span-2 sm:col-span-1"
      )}
    >
      <Link
        href={category.href}
        className="group relative block h-28 rounded-2xl p-[2px] shadow-md transition-shadow duration-200 hover:shadow-2xl sm:h-36"
      >
        <LiquidMetalBorder className="rounded-2xl" />
        <div className="relative z-10 flex h-full w-full flex-col justify-end overflow-hidden rounded-[14px] bg-navy">
          <Image
            src={category.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent transition-colors group-hover:from-navy/90" />
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              style={{ background: sheenBg }}
            />
          )}
          <span className="relative z-10 px-3 pb-3 text-sm font-semibold text-white">
            {category.label}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function CategoryTiles() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-2 gap-3 [perspective:1000px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {CATEGORIES.map((category, index) => (
        <CategoryTileCard
          key={category.label}
          category={category}
          index={index}
          reduceMotion={reduceMotion}
        />
      ))}
    </div>
  );
}
