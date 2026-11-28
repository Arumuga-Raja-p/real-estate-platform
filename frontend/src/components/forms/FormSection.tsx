import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function FormSection({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <fieldset className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6">
        <legend className="mb-1 flex items-center gap-2 px-1 text-sm font-semibold text-foreground">
          <span className="flex size-7 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
            <Icon size={15} />
          </span>
          {title}
        </legend>
        {children}
      </fieldset>
    </Reveal>
  );
}
