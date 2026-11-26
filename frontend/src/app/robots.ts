import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Auth-gated pages have no content to index, and an unauthenticated
      // crawler would only ever see their "please log in" state.
      disallow: ["/dashboard", "/create-property", "/edit-property"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
