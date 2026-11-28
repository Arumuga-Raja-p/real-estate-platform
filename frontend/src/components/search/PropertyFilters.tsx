"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/legacy/Select";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { PropertyTypeFilter } from "@/components/search/filters/PropertyTypeFilter";
import { BedroomFilter } from "@/components/search/filters/BedroomFilter";
import { PriceRangeFilter } from "@/components/search/filters/PriceRangeFilter";
import { buildSearchQuery } from "@/lib/searchParams";
import { FURNISHING_OPTIONS } from "@/constants/property";
import type { FurnishingStatus, PropertyType } from "@/types/property";

function useFilterDraft() {
  const searchParams = useSearchParams();

  // Local draft state so typing in "city" or a price box doesn't trigger a
  // navigation (and a server refetch) on every keystroke - only "Apply"
  // commits the draft to the URL, which is the single source of truth the
  // server-rendered results read from.
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [propertyType, setPropertyType] = useState<PropertyType | undefined>(
    (searchParams.get("propertyType") as PropertyType) || undefined
  );
  const [furnishingStatus, setFurnishingStatus] = useState<FurnishingStatus | undefined>(
    (searchParams.get("furnishingStatus") as FurnishingStatus) || undefined
  );
  const [minPrice, setMinPrice] = useState<number | undefined>(
    searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined
  );
  const [maxPrice, setMaxPrice] = useState<number | undefined>(
    searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined
  );
  const [minBedrooms, setMinBedrooms] = useState<number | undefined>(
    searchParams.get("minBedrooms") ? Number(searchParams.get("minBedrooms")) : undefined
  );

  const reset = () => {
    setCity("");
    setPropertyType(undefined);
    setFurnishingStatus(undefined);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setMinBedrooms(undefined);
  };

  return {
    city,
    setCity,
    propertyType,
    setPropertyType,
    furnishingStatus,
    setFurnishingStatus,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    minBedrooms,
    setMinBedrooms,
    reset,
  };
}

type FilterDraft = ReturnType<typeof useFilterDraft>;

function FilterFields({ draft }: { draft: FilterDraft }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <Input
        aria-label="City"
        placeholder="City"
        value={draft.city}
        onChange={(e) => draft.setCity(e.target.value)}
        className="h-11"
      />
      <PropertyTypeFilter value={draft.propertyType} onChange={draft.setPropertyType} />
      <BedroomFilter value={draft.minBedrooms} onChange={draft.setMinBedrooms} />
      <Select
        aria-label="Furnishing"
        options={FURNISHING_OPTIONS}
        placeholder="Any furnishing"
        value={draft.furnishingStatus ?? ""}
        onChange={(e) => draft.setFurnishingStatus((e.target.value as FurnishingStatus) || undefined)}
      />
      <PriceRangeFilter
        minPrice={draft.minPrice}
        maxPrice={draft.maxPrice}
        onChangeMin={draft.setMinPrice}
        onChangeMax={draft.setMaxPrice}
      />
    </div>
  );
}

export function PropertyFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const draft = useFilterDraft();
  const [sheetOpen, setSheetOpen] = useState(false);

  const applyFilters = () => {
    const query = buildSearchQuery(searchParams, {
      city: draft.city,
      propertyType: draft.propertyType,
      furnishingStatus: draft.furnishingStatus,
      minPrice: draft.minPrice,
      maxPrice: draft.maxPrice,
      minBedrooms: draft.minBedrooms,
    });
    router.push(`${pathname}?${query}`);
    setSheetOpen(false);
  };

  const clearFilters = () => {
    draft.reset();
    router.push(pathname);
    setSheetOpen(false);
  };

  return (
    <>
      {/* Desktop: inline filter bar */}
      <div className="hidden flex-col gap-3 rounded-2xl border border-border bg-background-subtle p-4 sm:flex">
        <FilterFields draft={draft} />
        <div className="flex gap-2">
          <Button type="button" onClick={applyFilters} className="bg-emerald text-white hover:bg-emerald-hover">
            Apply filters
          </Button>
          <Button type="button" variant="outline" onClick={clearFilters}>
            Clear all
          </Button>
        </div>
      </div>

      {/* Mobile: trigger + bottom sheet */}
      <div className="sm:hidden">
        <Button
          type="button"
          variant="outline"
          onClick={() => setSheetOpen(true)}
          className="flex w-full items-center justify-center gap-2"
        >
          <SlidersHorizontal size={16} />
          Filters
        </Button>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
            <SheetHeader>
              <SheetTitle>Filter properties</SheetTitle>
            </SheetHeader>
            <div className="px-4 py-2">
              <FilterFields draft={draft} />
            </div>
            <SheetFooter className="flex-row gap-2">
              <Button type="button" variant="outline" onClick={clearFilters} className="flex-1">
                Clear all
              </Button>
              <Button
                type="button"
                onClick={applyFilters}
                className="flex-1 bg-emerald text-white hover:bg-emerald-hover"
              >
                Apply filters
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
