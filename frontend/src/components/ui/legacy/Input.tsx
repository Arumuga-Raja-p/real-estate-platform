import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={error}
        className={cn(
          "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-foreground-muted outline-none transition-shadow focus:border-emerald focus:ring-2 focus:ring-emerald/20 disabled:opacity-50",
          error && "border-error focus:border-error",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
