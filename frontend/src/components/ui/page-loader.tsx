import { MorphingInfinity } from "@/components/ui/morphing-infinity";
import { cn } from "@/lib/utils";

interface PageLoaderProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

export function PageLoader({
  label = "Loading...",
  fullScreen = false,
  className,
}: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-center",
        fullScreen ? "min-h-[calc(100vh-8rem)] py-16" : "py-20",
        className
      )}
    >
      <MorphingInfinity className="size-16 text-emerald sm:size-20" strokeWidth={2.2} />
      {label && <p className="text-sm font-medium text-foreground-muted">{label}</p>}
    </div>
  );
}
