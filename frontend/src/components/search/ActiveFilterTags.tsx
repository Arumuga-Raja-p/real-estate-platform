"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildSearchQuery } from "@/lib/searchParams";
import { PROPERTY_TYPE_LABELS } from "@/constants/property";

// "sort" and pagination params are deliberately excluded - they're not
// "filters" the user is narrowing by, they're display preferences, so they
// don't get a removable chip here.
const FILTER_KEYS = ["search", "city", "propertyType", "furnishingStatus", "minPrice", "maxPrice", "minBedrooms"];

const LABELS: Record<string, (value: string) => string> = {
  search: (v) => `"${v}"`,
  city: (v) => v,
  propertyType: (v) => PROPERTY_TYPE_LABELS[v] ?? v,
  furnishingStatus: (v) => v.replace("_", " ").toLowerCase(),
  minPrice: (v) => `Min ₹${Number(v).toLocaleString("en-IN")}`,
  maxPrice: (v) => `Max ₹${Number(v).toLocaleString("en-IN")}`,
  minBedrooms: (v) => `${v}+ BHK`,
};

export function ActiveFilterTags() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeFilters = FILTER_KEYS.map((key) => {
    const value = searchParams.get(key);
    return value ? { key, value } : null;
  }).filter((f): f is { key: string; value: string } => f !== null);

  if (activeFilters.length === 0) return null;

  const removeFilter = (key: string) => {
    const query = buildSearchQuery(searchParams, { [key]: undefined });
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <AnimatePresence initial={false}>
        {activeFilters.map(({ key, value }) => (
          <motion.button
            key={key}
            type="button"
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => removeFilter(key)}
            className="flex items-center gap-1 rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald hover:bg-emerald/20"
          >
            {LABELS[key]?.(value) ?? value}
            <X size={12} />
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
