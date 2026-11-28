"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select } from "@/components/ui/legacy/Select";
import { buildSearchQuery } from "@/lib/searchParams";
import type { SortOption } from "@/types/search";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

export function SortDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sort = (searchParams.get("sort") as SortOption) || "newest";

  return (
    <Select
      aria-label="Sort by"
      options={SORT_OPTIONS}
      value={sort}
      onChange={(e) => {
        const query = buildSearchQuery(searchParams, { sort: e.target.value });
        router.push(`${pathname}?${query}`);
      }}
      className="h-10 w-auto"
    />
  );
}
