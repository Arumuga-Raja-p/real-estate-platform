import type { FurnishingStatus, PropertyType } from "@/types/property";

export type SortOption = "newest" | "price_asc" | "price_desc";

export interface PropertyFilters {
  search?: string;
  city?: string;
  propertyType?: PropertyType;
  furnishingStatus?: FurnishingStatus;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}
