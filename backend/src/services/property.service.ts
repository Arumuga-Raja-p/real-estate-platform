import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { ForbiddenError, NotFoundError } from "../utils/errors";
import type {
  CreatePropertyInput,
  PropertyQuery,
  UpdatePropertyInput,
} from "../validators/property.validator";

const propertyInclude = {
  images: { orderBy: { order: "asc" as const } },
  owner: { select: { id: true, name: true } },
};

// Centralized here rather than in the controller or a middleware, because
// "does this property exist, and do I own it" is a domain rule every
// mutation (update, delete, add/remove image) needs identically. Exported
// so inquiry.service (Module 9) can reuse the exact same check instead of
// duplicating it.
export async function assertOwnership(propertyId: string, userId: string) {
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property) {
    throw new NotFoundError("Property not found");
  }
  if (property.userId !== userId) {
    throw new ForbiddenError("You do not own this property");
  }
  return property;
}

export async function createProperty(userId: string, input: CreatePropertyInput) {
  const { images, ...data } = input;
  return prisma.property.create({
    data: {
      ...data,
      userId,
      images: { create: images },
    },
    include: propertyInclude,
  });
}

export async function getPropertyById(id: string) {
  const property = await prisma.property.findUnique({
    where: { id },
    include: propertyInclude,
  });
  if (!property) {
    throw new NotFoundError("Property not found");
  }
  return property;
}

const SORT_TO_ORDER_BY: Record<PropertyQuery["sort"], Prisma.PropertyOrderByWithRelationInput> = {
  newest: { createdAt: "desc" },
  price_asc: { price: "asc" },
  price_desc: { price: "desc" },
};

function buildPropertyWhere(filters: PropertyQuery): Prisma.PropertyWhereInput {
  const where: Prisma.PropertyWhereInput = { status: "ACTIVE" };

  if (filters.city) {
    where.city = { equals: filters.city, mode: "insensitive" };
  }
  if (filters.propertyType) {
    where.propertyType = filters.propertyType;
  }
  if (filters.furnishingStatus) {
    where.furnishingStatus = filters.furnishingStatus;
  }
  if (filters.minBedrooms !== undefined) {
    where.bedrooms = { gte: filters.minBedrooms };
  }
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    where.price = {
      ...(filters.minPrice !== undefined && { gte: filters.minPrice }),
      ...(filters.maxPrice !== undefined && { lte: filters.maxPrice }),
    };
  }
  // Free-text search across title/city/locality - a simple ILIKE-style
  // match via Prisma's `contains`, not a dedicated search index. Fine at
  // this scale; a real 50k+ catalog would need pg_trgm or a search engine
  // (covered later, in the scale-validation pass).
  if (filters.search) {
    where.OR = [
      { title: { contains: filters.search, mode: "insensitive" } },
      { city: { contains: filters.search, mode: "insensitive" } },
      { locality: { contains: filters.search, mode: "insensitive" } },
    ];
  }

  return where;
}

export async function listProperties(filters: PropertyQuery) {
  const { page, pageSize, sort } = filters;
  const where = buildPropertyWhere(filters);

  const [items, total] = await Promise.all([
    prisma.property.findMany({
      where,
      include: propertyInclude,
      orderBy: SORT_TO_ORDER_BY[sort],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.property.count({ where }),
  ]);
  return { items, total, page, pageSize };
}

const SIMILAR_PROPERTIES_LIMIT = 4;

export async function getSimilarProperties(propertyId: string) {
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property) {
    throw new NotFoundError("Property not found");
  }

  const price = Number(property.price);
  const priceMin = price * 0.8;
  const priceMax = price * 1.2;

  // Tier 1: same city + same type + within 20% of the price - the closest
  // real match a buyer would actually want ("more like this one").
  const tightMatches = await prisma.property.findMany({
    where: {
      id: { not: propertyId },
      status: "ACTIVE",
      city: property.city,
      propertyType: property.propertyType,
      price: { gte: priceMin, lte: priceMax },
    },
    include: propertyInclude,
    orderBy: { createdAt: "desc" },
    take: SIMILAR_PROPERTIES_LIMIT,
  });

  if (tightMatches.length >= SIMILAR_PROPERTIES_LIMIT) {
    return tightMatches;
  }

  // Tier 2 fallback: a new listing in a small city/type niche might have no
  // tight matches at all - broaden to "same city, anything" rather than
  // show nothing, excluding whatever Tier 1 already found.
  const excludeIds = [propertyId, ...tightMatches.map((p) => p.id)];
  const broadMatches = await prisma.property.findMany({
    where: {
      id: { notIn: excludeIds },
      status: "ACTIVE",
      city: property.city,
    },
    include: propertyInclude,
    orderBy: { createdAt: "desc" },
    take: SIMILAR_PROPERTIES_LIMIT - tightMatches.length,
  });

  return [...tightMatches, ...broadMatches];
}

export async function listPropertiesByOwner(userId: string) {
  return prisma.property.findMany({
    where: { userId },
    include: propertyInclude,
    orderBy: { createdAt: "desc" },
  });
}

export async function updateProperty(
  userId: string,
  propertyId: string,
  input: UpdatePropertyInput
) {
  await assertOwnership(propertyId, userId);
  return prisma.property.update({
    where: { id: propertyId },
    data: input,
    include: propertyInclude,
  });
}

export async function deleteProperty(userId: string, propertyId: string) {
  await assertOwnership(propertyId, userId);
  // property_images and inquiries rows cascade-delete automatically (see
  // schema.prisma onDelete: Cascade) - no manual cleanup needed here.
  await prisma.property.delete({ where: { id: propertyId } });
}

export async function addPropertyImage(
  userId: string,
  propertyId: string,
  image: { url: string; publicId: string; order?: number }
) {
  await assertOwnership(propertyId, userId);
  return prisma.propertyImage.create({
    data: { propertyId, ...image },
  });
}

export async function removePropertyImage(userId: string, propertyId: string, imageId: string) {
  await assertOwnership(propertyId, userId);
  const image = await prisma.propertyImage.findUnique({ where: { id: imageId } });
  if (!image || image.propertyId !== propertyId) {
    throw new NotFoundError("Image not found on this property");
  }
  await prisma.propertyImage.delete({ where: { id: imageId } });
  return image; // caller (Module 6) needs publicId to also delete from Cloudinary
}
