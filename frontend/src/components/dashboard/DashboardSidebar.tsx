import { Building2, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export type DashboardSection = "properties" | "inquiries";

const SECTIONS: { key: DashboardSection; label: string; icon: typeof Building2 }[] = [
  { key: "properties", label: "My Properties", icon: Building2 },
  { key: "inquiries", label: "Inquiries", icon: MessageSquare },
];

export function DashboardSidebar({
  active,
  onChange,
}: {
  active: DashboardSection;
  onChange: (section: DashboardSection) => void;
}) {
  return (
    <nav className="flex gap-2 sm:w-52 sm:flex-col">
      {SECTIONS.map((section) => (
        <button
          key={section.key}
          type="button"
          onClick={() => onChange(section.key)}
          className={cn(
            "flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
            active === section.key
              ? "bg-emerald/10 text-emerald"
              : "text-foreground-muted hover:bg-background-subtle"
          )}
        >
          <section.icon size={16} />
          {section.label}
        </button>
      ))}
    </nav>
  );
}
