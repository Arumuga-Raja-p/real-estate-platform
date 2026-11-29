import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageLoader } from "@/components/ui/page-loader";
import { getProperty } from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";
import { PropertyDetailsContent } from "./PropertyDetailsContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const { property } = await getProperty(id);
    const description = property.description.slice(0, 160);
    const imageUrl = property.images[0]?.url;

    return {
      title: property.title,
      description,
      // A relative canonical path resolves against the root layout's
      // metadataBase into an absolute URL - tells search engines this is
      // the one true address for this listing (prevents duplicate-content
      // penalties if the same property were ever reachable at another URL).
      alternates: { canonical: `/properties/${id}` },
      openGraph: {
        type: "website",
        title: property.title,
        description,
        url: `/properties/${id}`,
        images: imageUrl ? [{ url: imageUrl }] : undefined,
      },
      twitter: {
        card: imageUrl ? "summary_large_image" : "summary",
        title: property.title,
        description,
        images: imageUrl ? [imageUrl] : undefined,
      },
    };
  } catch (err) {
    // generateMetadata resolves before the page shell is sent (unless
    // streaming metadata is explicitly opted into, which this route isn't),
    // so calling notFound() here - rather than only inside the Suspense-
    // wrapped PropertyDetailsContent below - is what makes the response's
    // actual HTTP status 404 instead of a 200 that merely renders 404 UI
    // after the shell already streamed out.
    if (err instanceof ApiError && err.statusCode === 404) {
      notFound();
    }
    return { title: "Property" };
  }
}

export default function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <Container>
          <PageLoader fullScreen label="Loading property details..." />
        </Container>
      }
    >
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
}
