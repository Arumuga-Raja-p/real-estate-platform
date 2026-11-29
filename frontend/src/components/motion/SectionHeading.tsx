"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const wordVariants = {
  hidden: { opacity: 0, y: "0.5em" },
  visible: { opacity: 1, y: 0 },
};

const descriptionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
}

// Scroll-triggered section header: the title reveals word-by-word, then the
// description fades up right after - same word-reveal mechanics as the
// hero's AnimatedText, but gated on scrolling into view (whileInView, once)
// instead of firing on mount, since these sections sit below the fold.
export function SectionHeading({
  title,
  description,
  align = "left",
  className,
  headingClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const words = title.split(" ");

  if (reduceMotion) {
    return (
      <div className={cn(align === "center" && "text-center", className)}>
        <h2
          className={cn(
            "text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[2.75rem]",
            headingClassName
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn("mt-2 text-sm text-foreground-muted", descriptionClassName)}>{description}</p>
        )}
      </div>
    );
  }

  return (
    <motion.div
      className={cn(align === "center" && "text-center", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      <h2
        className={cn(
          "text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[2.75rem]",
          headingClassName
        )}
        aria-label={title}
      >
        {words.map((word, i) => (
          <span key={i}>
            <motion.span
              variants={wordVariants}
              transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
              className="inline-block"
              aria-hidden="true"
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
      {description && (
        <motion.p
          variants={descriptionVariants}
          transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
          className={cn("mt-2 text-sm text-foreground-muted", descriptionClassName)}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
