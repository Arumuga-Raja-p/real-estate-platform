import { SortDropdown } from "@/components/search/SortDropdown";

export function SearchResultsHeader({ total }: { total: number }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-foreground-muted">
        {total} {total === 1 ? "property" : "properties"} found
      </p>
      <SortDropdown />
    </div>
  );
}
