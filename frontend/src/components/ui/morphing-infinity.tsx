"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MorphingInfinityProps {
  className?: string;
  strokeWidth?: number;
}

const CIRCLE_PATH =
  "M 12 4 C 16.4 4 20 7.6 20 12 C 20 16.4 16.4 20 12 20 C 7.6 20 4 16.4 4 12 C 4 7.6 7.6 4 12 4 Z";

const INFINITY_PATH =
  "M 12 12 C 14.2 7.5 19.5 7.5 20.5 12 C 21.5 16.5 14.2 16.5 12 12 C 9.8 7.5 2.5 7.5 3.5 12 C 4.5 16.5 9.8 16.5 12 12 Z";

export function MorphingInfinity({ className, strokeWidth = 2.2 }: MorphingInfinityProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={cn("size-6", className)}
      >
        <path
          d={INFINITY_PATH}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      {/* Subtle ghost track */}
      <motion.path
        d={INFINITY_PATH}
        stroke="currentColor"
        strokeOpacity={0.18}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ d: [CIRCLE_PATH, INFINITY_PATH, CIRCLE_PATH] }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Morphing & flowing active stroke */}
      <motion.path
        d={INFINITY_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="18 42"
        animate={{
          d: [CIRCLE_PATH, INFINITY_PATH, CIRCLE_PATH],
          strokeDashoffset: [0, -60, -120],
        }}
        transition={{
          d: {
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          },
          strokeDashoffset: {
            duration: 2.4,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      />
    </svg>
  );
}
