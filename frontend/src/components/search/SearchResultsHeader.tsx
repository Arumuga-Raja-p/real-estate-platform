import { SortDropdown } from "@/components/search/SortDropdown";

export function SearchResultsHeader({ total }: { total: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/90 px-3.5 py-1.5 text-sm font-medium text-foreground-muted shadow-xs backdrop-blur-sm">
        <span className="size-2 rounded-full bg-emerald" aria-hidden="true" />
        <span>
          <span className="font-semibold text-foreground">{total}</span>{" "}
          {total === 1 ? "property" : "properties"} found
        </span>
      </div>
      <SortDropdown />
    </div>
  );
}
