"use client";

import { forwardRef, useId, useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { Check, Eye, EyeOff, Lock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
  showStrength?: boolean;
}

const STRENGTH_RULES = [
  { label: "8+ chars", test: (v: string) => v.length >= 8 },
  { label: "Uppercase", test: (v: string) => /[A-Z]/.test(v) },
  { label: "Number", test: (v: string) => /\d/.test(v) },
] as const;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, id, showStrength = false, onChange, ...inputProps }, ref) => {
    const [visible, setVisible] = useState(false);
    const [val, setVal] = useState("");
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (showStrength) setVal(e.target.value);
      onChange?.(e);
    };

    const passedCount = STRENGTH_RULES.reduce((acc, rule) => acc + (rule.test(val) ? 1 : 0), 0);
    const strengthScore = val.length === 0 ? 0 : Math.min(4, passedCount + (val.length >= 12 ? 1 : 0));
    const strengthLabel =
      strengthScore <= 1 ? "Weak" : strengthScore === 2 ? "Fair" : strengthScore === 3 ? "Good" : "Strong";
    const barColor =
      strengthScore <= 1
        ? "bg-error"
        : strengthScore === 2
          ? "bg-warning"
          : "bg-emerald";

    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          {label}
        </Label>
        <div className="group relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-foreground-muted transition-all duration-200 group-focus-within:scale-105 group-focus-within:text-emerald"
          >
            <Lock className="size-4" />
          </span>
          <Input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            onChange={handleChange}
            className="h-11 rounded-xl border-border/90 bg-background-subtle/50 pl-10 pr-10 transition-all duration-200 focus-visible:border-emerald focus-visible:bg-card focus-visible:ring-emerald/20"
            {...inputProps}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-foreground-muted transition-colors hover:text-foreground"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={visible ? "hide" : "show"}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center"
              >
                {visible ? <EyeOff size={17} /> : <Eye size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Live password strength meter on Sign Up */}
        <AnimatePresence initial={false}>
          {showStrength && val.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden pt-1"
            >
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-colors duration-300",
                      step <= strengthScore ? barColor : "bg-border"
                    )}
                  />
                ))}
                <span className="ml-1 text-[11px] font-semibold text-foreground-muted">
                  {strengthLabel}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {STRENGTH_RULES.map((rule) => {
                  const ok = rule.test(val);
                  return (
                    <span
                      key={rule.label}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors duration-200",
                        ok
                          ? "border-emerald/30 bg-emerald/10 text-emerald"
                          : "border-border bg-background-subtle text-foreground-muted"
                      )}
                    >
                      <Check className={cn("size-3 transition-transform", ok ? "scale-100" : "scale-75 opacity-40")} />
                      {rule.label}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {error && (
            <motion.p
              id={`${inputId}-error`}
              role="alert"
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              className="text-xs font-medium text-error"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";
