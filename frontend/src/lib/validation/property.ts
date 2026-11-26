import { z } from "zod";

// Mirrors backend/src/validators/property.validator.ts's createPropertySchema
// (minus `images`, which Module 6 adds via a separate upload step).
export const propertyFormSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(150),
  description: z.string().trim().min(20, "Description must be at least 20 characters").max(5000),
  city: z.string().trim().min(2, "City is required").max(100),
  locality: z.string().trim().min(2, "Locality is required").max(100),
  address: z.string().trim().min(5, "Address is required").max(300),
  price: z.coerce.number().positive("Price must be greater than 0").max(1_000_000_000),
  propertyType: z.enum(["APARTMENT", "VILLA", "INDEPENDENT_HOUSE", "PLOT", "COMMERCIAL"], {
    error: "Select a property type",
  }),
  bedrooms: z.coerce.number().int().min(0).max(50),
  bathrooms: z.coerce.number().int().min(0).max(50),
  area: z.coerce.number().int().positive("Area must be greater than 0").max(1_000_000),
  furnishingStatus: z.enum(["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"], {
    error: "Select a furnishing status",
  }),
});

// z.coerce fields (price, bedrooms, bathrooms, area) accept `unknown` as
// *input* (e.g. a string from a number input before coercion) but produce
// `number` as *output* after parsing - these need to be two distinct types.
export type PropertyFormInput = z.input<typeof propertyFormSchema>;
export type PropertyFormValues = z.output<typeof propertyFormSchema>;
