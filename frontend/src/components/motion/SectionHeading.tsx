import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
}

export function SectionHeading({
  title,
  description,
  align = "left",
  className,
  headingClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <h2
        className={cn(
          "text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[2.75rem]",
          headingClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-2 text-sm text-foreground-muted", descriptionClassName)}>{description}</p>
      )}
    </div>
  );
}
