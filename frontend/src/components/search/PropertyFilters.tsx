"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { PropertyTypeFilter } from "@/components/search/filters/PropertyTypeFilter";
import { BedroomFilter } from "@/components/search/filters/BedroomFilter";
import { PriceRangeFilter } from "@/components/search/filters/PriceRangeFilter";
import { buildSearchQuery } from "@/lib/searchParams";
import { FURNISHING_OPTIONS } from "@/constants/property";
import type { FurnishingStatus, PropertyType } from "@/types/property";

export function PropertyFilters() {
  const router = useRouter();
  const pathname = usePathname();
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

  const applyFilters = () => {
    const query = buildSearchQuery(searchParams, {
      city,
      propertyType,
      furnishingStatus,
      minPrice,
      maxPrice,
      minBedrooms,
    });
    router.push(`${pathname}?${query}`);
  };

  const clearFilters = () => {
    setCity("");
    setPropertyType(undefined);
    setFurnishingStatus(undefined);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setMinBedrooms(undefined);
    router.push(pathname);
  };

  return (
    <div className="flex flex-col gap-3 rounded border border-border bg-background-subtle p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Input
          aria-label="City"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <PropertyTypeFilter value={propertyType} onChange={setPropertyType} />
        <BedroomFilter value={minBedrooms} onChange={setMinBedrooms} />
        <Select
          aria-label="Furnishing"
          options={FURNISHING_OPTIONS}
          placeholder="Any furnishing"
          value={furnishingStatus ?? ""}
          onChange={(e) => setFurnishingStatus((e.target.value as FurnishingStatus) || undefined)}
        />
        <PriceRangeFilter
          minPrice={minPrice}
          maxPrice={maxPrice}
          onChangeMin={setMinPrice}
          onChangeMax={setMaxPrice}
        />
      </div>
      <div className="flex gap-2">
        <Button type="button" onClick={applyFilters}>
          Apply filters
        </Button>
        <Button type="button" variant="outline" onClick={clearFilters}>
          Clear all
        </Button>
      </div>
    </div>
  );
}
