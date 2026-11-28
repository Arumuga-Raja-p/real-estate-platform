import { type TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={error}
        className={cn(
          "min-h-28 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground-muted outline-none transition-shadow focus:border-emerald focus:ring-2 focus:ring-emerald/20 disabled:opacity-50",
          error && "border-error focus:border-error",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
