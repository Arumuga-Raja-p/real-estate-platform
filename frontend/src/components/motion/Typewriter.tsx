"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypewriterProps {
  words: string[];
  className?: string;
  typingSpeedMs?: number;
  pauseMs?: number;
}

// Rotates through `words`, typing and deleting each one, with a blinking
// cursor. Used for the hero's "Find your perfect Apartment / Villa / ..."
// subtext. Falls back to a static first word under prefers-reduced-motion.
export function Typewriter({ words, className, typingSpeedMs = 60, pauseMs = 1800 }: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const current = words[wordIndex % words.length];

    if (!deleting && display === current) {
      const pause = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(pause);
    }

    if (deleting && display === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
      return;
    }

    const step = setTimeout(
      () => {
        setDisplay((d) => (deleting ? current.slice(0, d.length - 1) : current.slice(0, d.length + 1)));
      },
      deleting ? typingSpeedMs / 2 : typingSpeedMs
    );
    return () => clearTimeout(step);
  }, [display, deleting, wordIndex, words, typingSpeedMs, pauseMs, reduceMotion]);

  if (reduceMotion) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={className}>
      {display}
      <span className="ml-0.5 animate-pulse" aria-hidden="true">
        |
      </span>
    </span>
  );
}
