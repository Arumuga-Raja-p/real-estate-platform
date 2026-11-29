import type { ReactNode } from "react";
import { DashboardSidebar, type DashboardSection } from "@/components/dashboard/DashboardSidebar";

export function DashboardLayout({
  activeSection,
  onSectionChange,
  children,
}: {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
      <DashboardSidebar active={activeSection} onChange={onSectionChange} />
      <div className="min-w-0 flex-1 rounded-2xl border border-border bg-card p-5">{children}</div>
    </div>
  );
}
