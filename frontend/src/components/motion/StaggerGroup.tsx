"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, staggerContainer } from "@/lib/motion";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
}

// Wraps a list of children and staggers their fade-up reveal. Each direct
// child gets its own motion.div — callers don't need to animate children themselves.
export function StaggerGroup({ children, className, itemClassName }: StaggerGroupProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} className={itemClassName} variants={fadeUp}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
