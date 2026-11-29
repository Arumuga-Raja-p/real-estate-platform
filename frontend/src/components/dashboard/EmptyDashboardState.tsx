import Link from "next/link";
import { Inbox } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export function EmptyDashboardState({
  title,
  description,
  actionHref,
  onAction,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  onAction?: () => void;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-background-subtle text-foreground-muted">
        <Inbox size={18} />
      </div>
      <p className="font-medium text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-foreground-muted">{description}</p>
      {onAction && actionLabel ? (
        <Button type="button" size="sm" onClick={onAction} className="bg-emerald text-white hover:bg-emerald-hover">
          {actionLabel}
        </Button>
      ) : (
        actionHref &&
        actionLabel && (
          <Link href={actionHref} className={buttonVariants({ size: "sm", className: "bg-emerald text-white hover:bg-emerald-hover" })}>
            {actionLabel}
          </Link>
        )
      )}
    </div>
  );
}
