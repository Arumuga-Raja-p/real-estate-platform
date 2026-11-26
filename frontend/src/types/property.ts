export type PropertyType = "APARTMENT" | "VILLA" | "INDEPENDENT_HOUSE" | "PLOT" | "COMMERCIAL";
export type FurnishingStatus = "UNFURNISHED" | "SEMI_FURNISHED" | "FULLY_FURNISHED";
export type PropertyStatus = "ACTIVE" | "SOLD" | "RENTED" | "INACTIVE";

export interface PropertyImage {
  id: string;
  url: string;
  publicId: string;
  order: number;
}

export interface PropertyOwner {
  id: string;
  name: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  locality: string;
  address: string;
  price: string; // Prisma Decimal serializes as a string over JSON
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  furnishingStatus: FurnishingStatus;
  status: PropertyStatus;
  createdAt: string;
  images: PropertyImage[];
  owner: PropertyOwner;
}

export interface PropertyListResult {
  items: Property[];
  total: number;
  page: number;
  pageSize: number;
}
