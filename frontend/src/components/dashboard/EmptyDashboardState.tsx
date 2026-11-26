import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

export function EmptyDashboardState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded border border-dashed border-border py-16 text-center">
      <p className="font-medium text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-foreground-muted">{description}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className={buttonVariants("primary", "sm")}>
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
