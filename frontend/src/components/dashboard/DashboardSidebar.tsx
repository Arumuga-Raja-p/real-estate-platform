"use client";

import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, Heart, LogOut, MessageSquare, PlusCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";

export type DashboardSection = "properties" | "favorites" | "inquiries" | "profile";

const NAV_ITEMS: { key: DashboardSection; label: string; icon: typeof Building2 }[] = [
  { key: "properties", label: "My Properties", icon: Building2 },
  { key: "favorites", label: "Favorites", icon: Heart },
  { key: "inquiries", label: "Messages", icon: MessageSquare },
  { key: "profile", label: "Profile", icon: User },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function DashboardSidebar({
  active,
  onChange,
  propertyCount,
  inquiryCount,
}: {
  active: DashboardSection;
  onChange: (section: DashboardSection) => void;
  propertyCount?: number;
  inquiryCount?: number;
}) {
  const { user, logout } = useAuth();
  const { openModal } = useCreatePropertyModal();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const counts: Partial<Record<DashboardSection, number>> = {
    properties: propertyCount,
    inquiries: inquiryCount,
  };

  return (
    <aside className="flex w-full shrink-0 flex-col gap-3 sm:w-64">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-[0_4px_20px_rgba(23,43,77,0.04)]">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white ring-2 ring-gold/40">
            {user ? initials(user.name) : "?"}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-navy">{user?.name}</p>
            <p className="truncate text-xs text-foreground-muted">{user?.email}</p>
          </div>
        </div>

        <nav className="relative flex flex-col gap-1" aria-label="Dashboard sections">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            const badge = counts[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChange(item.key)}
                className={cn(
                  "group relative flex cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200",
                  isActive ? "text-emerald" : "text-foreground-muted hover:text-navy"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="dashboard-sidebar-active"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-emerald/10 ring-1 ring-emerald/20"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <item.icon
                    size={16}
                    className={cn(
                      "transition-transform duration-200",
                      isActive ? "scale-105 text-emerald" : "group-hover:scale-105"
                    )}
                  />
                  {item.label}
                </span>
                {typeof badge === "number" && badge > 0 && (
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                      isActive ? "bg-emerald text-white" : "bg-slate-100 text-foreground-muted"
                    )}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openModal}
          className="group relative flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#f5d89a]/80 bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-3.5 py-2.5 text-sm font-bold text-navy shadow-[0_4px_0_#8f6523,0_8px_18px_rgba(23,59,101,0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#8f6523,0_12px_22px_rgba(214,168,95,0.38)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f6523,0_3px_6px_rgba(0,0,0,0.2)]"
        >
          {!reduceMotion && (
            <motion.span
              aria-hidden
              animate={{ x: ["-150%", "250%"] }}
              transition={{ duration: 2.3, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
          )}
          <PlusCircle size={16} className="relative z-10 transition-transform duration-200 group-hover:rotate-90" />
          <span className="relative z-10">Add Property</span>
        </button>
      </div>

      <button
        type="button"
        onClick={async () => {
          await logout();
          router.push("/");
        }}
        className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5 text-left text-sm font-medium text-foreground-muted transition-all duration-200 hover:border-red-200 hover:bg-red-50/50 hover:text-red-600"
      >
        <LogOut size={16} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        Log out
      </button>
    </aside>
  );
}
