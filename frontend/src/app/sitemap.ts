import type { MetadataRoute } from "next";
import { listProperties } from "@/services/propertyService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/properties`, changeFrequency: "hourly", priority: 0.9 },
  ];

  // Best-effort: a sitemap with just the static routes is still valid if
  // the backend happens to be unreachable at build/request time - better
  // than failing the whole route.
  let propertyRoutes: MetadataRoute.Sitemap = [];
  try {
    // Capped at the backend's max pageSize (50) - a real 50k+ catalog would
    // need a sitemap index (several numbered sitemap files) instead of one
    // flat list, deferred to the later scale-validation pass.
    const { items } = await listProperties({ pageSize: 50, sort: "newest" });
    propertyRoutes = items.map((property) => ({
      url: `${siteUrl}/properties/${property.id}`,
      lastModified: property.createdAt,
      changeFrequency: "daily",
      priority: 0.7,
    }));
  } catch {
    // Ignored deliberately - see comment above.
  }

  return [...staticRoutes, ...propertyRoutes];
}
