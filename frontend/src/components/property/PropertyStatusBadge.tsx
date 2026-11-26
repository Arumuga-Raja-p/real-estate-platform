import { cn } from "@/lib/utils";
import type { PropertyStatus } from "@/types/property";

const STATUS_STYLES: Record<PropertyStatus, string> = {
  ACTIVE: "bg-success/10 text-success",
  SOLD: "bg-foreground-muted/10 text-foreground-muted",
  RENTED: "bg-primary/10 text-primary",
  INACTIVE: "bg-warning/10 text-warning",
};

const STATUS_LABELS: Record<PropertyStatus, string> = {
  ACTIVE: "Active",
  SOLD: "Sold",
  RENTED: "Rented",
  INACTIVE: "Inactive",
};

export function PropertyStatusBadge({ status }: { status: PropertyStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
        STATUS_STYLES[status]
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
