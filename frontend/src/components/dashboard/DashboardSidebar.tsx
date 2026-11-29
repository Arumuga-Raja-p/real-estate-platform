"use client";

import { useRouter } from "next/navigation";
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
}: {
  active: DashboardSection;
  onChange: (section: DashboardSection) => void;
}) {
  const { user, logout } = useAuth();
  const { openModal } = useCreatePropertyModal();
  const router = useRouter();

  return (
    <aside className="flex w-full flex-col gap-4 sm:w-60 sm:shrink-0">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4">
        {user && (
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
              {initials(user.name)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-xs text-foreground-muted">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              aria-current={active === item.key ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                active === item.key
                  ? "bg-emerald/10 text-emerald"
                  : "text-foreground-muted hover:bg-background-subtle hover:text-foreground"
              )}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={openModal}
          className="group relative flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#f5d89a]/80 bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-3.5 py-2.5 text-sm font-bold text-navy shadow-[0_4px_0_#8f6523,0_8px_18px_rgba(23,59,101,0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#8f6523,0_12px_22px_rgba(214,168,95,0.38)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f6523,0_3px_6px_rgba(0,0,0,0.2)]"
        >
          <PlusCircle size={16} className="transition-transform duration-200 group-hover:rotate-90" />
          Add Property
        </button>
      </div>

      <button
        type="button"
        onClick={async () => {
          await logout();
          router.push("/");
        }}
        className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 text-left text-sm font-medium text-foreground-muted transition-colors hover:bg-background-subtle hover:text-foreground"
      >
        <LogOut size={16} />
        Log out
      </button>
    </aside>
  );
}
