// Curated Unsplash real-estate photography, used only on the home page's
// decorative sections (hero, categories, cities, testimonials). Every URL
// here was curl-verified to return HTTP 200 before being added. Real
// property images always come from Cloudinary via the backend, never this file.

function unsplash(id: string, params = "w=1600&q=80") {
  return `https://images.unsplash.com/${id}?${params}`;
}

export const HERO_IMAGES = [
  unsplash("photo-1600596542815-ffad4c1539a9"), // modern living room, large windows
  unsplash("photo-1600607687939-ce8a6c25118c"), // luxury house exterior, pool
  unsplash("photo-1512917774080-9991f1c4c750"), // apartment building exterior, blue sky
];

export const CATEGORY_IMAGES = {
  APARTMENT: unsplash("photo-1512915922686-57c11dde9b6b", "w=800&q=80"),
  VILLA: unsplash("photo-1600585154340-be6161a56a0c", "w=800&q=80"),
  INDEPENDENT_HOUSE: unsplash("photo-1570129477492-45c003edd2be", "w=800&q=80"),
  PLOT: unsplash("photo-1600047509807-ba8f99d2cdde", "w=800&q=80"),
  COMMERCIAL: unsplash("photo-1497366216548-37526070297c", "w=800&q=80"),
  PG_COLIVING: unsplash("photo-1522708323590-d24dbb6b0267", "w=800&q=80"),
} as const;

export const CITY_IMAGES: Record<string, string> = {
  Bangalore: unsplash("photo-1580587771525-78b9dba3b914", "w=900&q=80"),
  Mumbai: unsplash("photo-1529253355930-ddbe423a2ac7", "w=900&q=80"),
  Chennai: unsplash("photo-1582510003544-4d00b7f74220", "w=900&q=80"),
  Delhi: unsplash("photo-1587474260584-136574528ed5", "w=900&q=80"),
  Hyderabad: unsplash("photo-1512917774080-9991f1c4c750", "w=900&q=80"),
  Pune: unsplash("photo-1512915922686-57c11dde9b6b", "w=900&q=80"),
};

export const CTA_BACKGROUND = unsplash("photo-1600566753086-00f18fb6b3ea", "w=1920&q=60");

export const TESTIMONIAL_AVATARS = [
  unsplash("photo-1560184897-ae75f418493e", "w=200&q=80&fit=crop&facepad=2"),
  unsplash("photo-1502672260266-1c1ef2d93688", "w=200&q=80&fit=crop&facepad=2"),
  unsplash("photo-1484807352052-23338990c6c6", "w=200&q=80&fit=crop&facepad=2"),
];
