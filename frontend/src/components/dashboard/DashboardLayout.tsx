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
    <div className="flex flex-col gap-6 sm:flex-row">
      <DashboardSidebar active={activeSection} onChange={onSectionChange} />
      <div className="flex-1">{children}</div>
    </div>
  );
}
