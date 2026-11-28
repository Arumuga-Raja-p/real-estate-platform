"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** Delay (seconds) before the first word starts animating. */
  delay?: number;
}

const wordVariants = {
  hidden: { opacity: 0, y: "0.6em" },
  visible: { opacity: 1, y: 0 },
};

// Word-by-word reveal for headlines. Splits on spaces so each word animates
// in with a small stagger, giving the "line reveal" effect from the brief
// without pulling in a dedicated text-animation library.
export function AnimatedText({ text, className, delay = 0 }: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
          className="inline-block"
          aria-hidden="true"
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
