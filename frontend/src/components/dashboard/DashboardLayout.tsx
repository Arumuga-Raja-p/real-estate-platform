"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DashboardSidebar, type DashboardSection } from "@/components/dashboard/DashboardSidebar";

export function DashboardLayout({
  activeSection,
  onSectionChange,
  propertyCount,
  inquiryCount,
  children,
}: {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  propertyCount?: number;
  inquiryCount?: number;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
      <DashboardSidebar
        active={activeSection}
        onChange={onSectionChange}
        propertyCount={propertyCount}
        inquiryCount={inquiryCount}
      />
      <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_4px_20px_rgba(23,43,77,0.04)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
