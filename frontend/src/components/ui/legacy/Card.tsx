import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded border border-border bg-background shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    />
  );
}
