import { z } from "zod";
import { paginationQuerySchema } from "./pagination.validator";

// Kept as literal tuples (not z.nativeEnum(PrismaEnum)) so this file has no
// compile-time dependency on the generated Prisma client - it's duplicated
// from schema.prisma deliberately, the same trade-off as the frontend's
// duplicated Zod schemas in Module 4.
export const PROPERTY_TYPES = ["APARTMENT", "VILLA", "INDEPENDENT_HOUSE", "PLOT", "COMMERCIAL"] as const;
export const FURNISHING_STATUSES = ["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"] as const;
const PROPERTY_STATUSES = ["ACTIVE", "SOLD", "RENTED", "INACTIVE"] as const;

export const imageInputSchema = z.object({
  url: z.string().url(),
  publicId: z.string().min(1),
  order: z.number().int().min(0).default(0),
});

export const createPropertySchema = z.object({
  title: z.string().trim().min(5).max(150),
  description: z.string().trim().min(20).max(5000),
  city: z.string().trim().min(2).max(100),
  locality: z.string().trim().min(2).max(100),
  address: z.string().trim().min(5).max(300),
  price: z.number().positive().max(1_000_000_000),
  propertyType: z.enum(PROPERTY_TYPES),
  bedrooms: z.number().int().min(0).max(50),
  bathrooms: z.number().int().min(0).max(50),
  area: z.number().int().positive().max(1_000_000),
  furnishingStatus: z.enum(FURNISHING_STATUSES),
  images: z.array(imageInputSchema).max(20).optional().default([]),
});

export const updatePropertySchema = createPropertySchema
  .omit({ images: true })
  .partial()
  .extend({
    status: z.enum(PROPERTY_STATUSES).optional(),
  });

export const SORT_OPTIONS = ["newest", "price_asc", "price_desc"] as const;

// All filters optional - an empty query is just "show everything", same
// endpoint the plain listing page (Module 5) already used.
export const propertyQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().min(1).max(150).optional(),
  city: z.string().trim().min(1).max(100).optional(),
  propertyType: z.enum(PROPERTY_TYPES).optional(),
  furnishingStatus: z.enum(FURNISHING_STATUSES).optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  minBedrooms: z.coerce.number().int().min(0).max(50).optional(),
  sort: z.enum(SORT_OPTIONS).default("newest"),
});

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
export type PropertyQuery = z.infer<typeof propertyQuerySchema>;
