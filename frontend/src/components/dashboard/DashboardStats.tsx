"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2, CheckCircle2, Inbox, Send } from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";
import type { DashboardSection } from "@/components/dashboard/DashboardSidebar";
import { cn } from "@/lib/utils";

const STAT_META = [
  {
    icon: Building2,
    iconBg: "text-navy bg-navy/10",
    accentBar: "from-navy/70 to-navy/20",
    target: "properties" as DashboardSection,
  },
  {
    icon: CheckCircle2,
    iconBg: "text-emerald bg-emerald/10",
    accentBar: "from-emerald to-emerald/30",
    target: "properties" as DashboardSection,
  },
  {
    icon: Inbox,
    iconBg: "text-gold-hover bg-gold/15",
    accentBar: "from-gold to-gold/30",
    target: "inquiries" as DashboardSection,
  },
  {
    icon: Send,
    iconBg: "text-emerald bg-emerald/10",
    accentBar: "from-emerald/80 to-gold/40",
    target: "inquiries" as DashboardSection,
  },
] as const;

function StatTile({
  label,
  value,
  index,
  onSelect,
}: {
  label: string;
  value: number;
  index: number;
  onSelect?: (section: DashboardSection) => void;
}) {
  const reduceMotion = useReducedMotion();
  const meta = STAT_META[index];
  const Icon = meta.icon;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect?.(meta.target)}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={cn(
        "group relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border border-border bg-card p-4 text-left shadow-[0_2px_10px_rgba(23,43,77,0.03)] transition-all duration-200",
        "hover:border-emerald/35 hover:shadow-[0_12px_28px_rgba(23,59,101,0.08)]"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          meta.accentBar
        )}
      />
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
          meta.iconBg
        )}
      >
        <Icon size={19} />
      </div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-navy">
          <CountUp to={value} />
        </p>
        <p className="text-xs font-medium text-foreground-muted sm:text-sm">{label}</p>
      </div>
    </motion.button>
  );
}

export function DashboardStats({
  totalProperties,
  activeProperties,
  receivedCount,
  sentCount,
  onSelectSection,
}: {
  totalProperties: number;
  activeProperties: number;
  receivedCount: number;
  sentCount: number;
  onSelectSection?: (section: DashboardSection) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
      <StatTile label="Total listings" value={totalProperties} index={0} onSelect={onSelectSection} />
      <StatTile label="Active listings" value={activeProperties} index={1} onSelect={onSelectSection} />
      <StatTile label="Inquiries received" value={receivedCount} index={2} onSelect={onSelectSection} />
      <StatTile label="Inquiries sent" value={sentCount} index={3} onSelect={onSelectSection} />
    </div>
  );
}
