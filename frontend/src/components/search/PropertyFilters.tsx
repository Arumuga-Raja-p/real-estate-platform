"use client";

import { useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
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
import { FURNISHING_OPTIONS, PROPERTY_TYPE_OPTIONS } from "@/constants/property";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { FurnishingStatus, PropertyType } from "@/types/property";

function useFilterDraft() {
  const searchParams = useSearchParams();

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
        className="h-11 bg-card"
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
  const [expanded, setExpanded] = useState(false);

  const activeType = (searchParams.get("propertyType") as PropertyType | null) ?? undefined;
  const activeCount = [
    searchParams.get("city"),
    searchParams.get("propertyType"),
    searchParams.get("furnishingStatus"),
    searchParams.get("minPrice"),
    searchParams.get("maxPrice"),
    searchParams.get("minBedrooms"),
  ].filter(Boolean).length;

  const selectQuickType = (type?: PropertyType) => {
    draft.setPropertyType(type);
    const query = buildSearchQuery(searchParams, { propertyType: type });
    router.push(`${pathname}?${query}`);
  };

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

  const quickTypes: Array<{ label: string; value?: PropertyType }> = [
    { label: "All", value: undefined },
    ...PROPERTY_TYPE_OPTIONS.map((opt) => ({
      label: opt.label,
      value: opt.value as PropertyType,
    })),
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Interactive quick property-type pills + desktop filter toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-border/80 bg-card/90 p-1 shadow-xs backdrop-blur-sm">
          {quickTypes.map((item) => {
            const isActive = activeType === item.value;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => selectQuickType(item.value)}
                className={cn(
                  "relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  isActive ? "text-white" : "text-foreground-muted hover:text-navy"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="browse-type-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-navy to-emerald shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop expand toggle */}
        <div className="hidden items-center gap-2 sm:flex">
          {activeCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-9 gap-1.5 text-xs text-foreground-muted hover:text-foreground"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => setExpanded((v) => !v)}
            className={cn(
              "h-9 gap-2 rounded-xl border-border/90 bg-card/90 px-3.5 text-xs font-semibold backdrop-blur-sm transition-colors",
              expanded && "border-emerald/50 bg-emerald/5 text-emerald"
            )}
          >
            <SlidersHorizontal className="size-3.5" />
            <span>More filters</span>
            {activeCount > 0 && (
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-emerald text-[10px] font-bold text-white">
                {activeCount}
              </span>
            )}
            <ChevronDown
              className={cn("size-3.5 transition-transform duration-200", expanded && "rotate-180")}
            />
          </Button>
        </div>
      </div>

      {/* Desktop: animated collapsible filter bar */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_PREMIUM }}
            className="hidden overflow-hidden sm:block"
          >
            <div className="flex flex-col gap-3 rounded-[1.5rem] border-[4px] border-white bg-card/90 p-4 shadow-sm ring-1 ring-border/70 backdrop-blur-md">
              <FilterFields draft={draft} />
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={applyFilters}
                  className="bg-emerald text-white hover:bg-emerald-hover"
                >
                  Apply filters
                </Button>
                <Button type="button" variant="outline" onClick={clearFilters}>
                  Clear all
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile: trigger + bottom sheet */}
      <div className="sm:hidden">
        <Button
          type="button"
          variant="outline"
          onClick={() => setSheetOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-card/90"
        >
          <SlidersHorizontal size={16} />
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald text-[11px] font-bold text-white">
              {activeCount}
            </span>
          )}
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
    </div>
  );
}
