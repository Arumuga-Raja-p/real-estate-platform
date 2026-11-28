import { PropertyGrid } from "@/components/property/PropertyGrid";
import { SearchResultsHeader } from "@/components/search/SearchResultsHeader";
import { ActiveFilterTags } from "@/components/search/ActiveFilterTags";
import { Pagination } from "@/components/search/Pagination";
import { EmptyState } from "@/components/ui/legacy/EmptyState";
import { listProperties } from "@/services/propertyService";
import type { PropertyFilters as PropertyFiltersType } from "@/types/search";

type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parseFilters(raw: RawSearchParams): PropertyFiltersType {
  const minPrice = first(raw.minPrice);
  const maxPrice = first(raw.maxPrice);
  const minBedrooms = first(raw.minBedrooms);
  const page = first(raw.page);

  return {
    search: first(raw.search),
    city: first(raw.city),
    propertyType: first(raw.propertyType) as PropertyFiltersType["propertyType"],
    furnishingStatus: first(raw.furnishingStatus) as PropertyFiltersType["furnishingStatus"],
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    minBedrooms: minBedrooms ? Number(minBedrooms) : undefined,
    sort: (first(raw.sort) as PropertyFiltersType["sort"]) ?? "newest",
    page: page ? Number(page) : 1,
    pageSize: 12,
  };
}

// Takes the raw `searchParams` Promise (not the already-awaited object) so
// the await happens here, inside the component Suspense suspends on - same
// fix as /properties/[id] in Module 5: awaiting it one level up, in the
// parent page component, would block the page shell instead of streaming.
export async function PropertyResults({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const raw = await searchParams;
  const filters = parseFilters(raw);
  const { items, total, page, pageSize } = await listProperties(filters);

  return (
    <div className="flex flex-col gap-4">
      <ActiveFilterTags />
      <SearchResultsHeader total={total} />
      {items.length === 0 ? (
        <EmptyState
          title="No properties match your filters"
          description="Try adjusting or clearing some filters."
        />
      ) : (
        <PropertyGrid properties={items} />
      )}
      <Pagination page={page} pageSize={pageSize} total={total} />
    </div>
  );
}
