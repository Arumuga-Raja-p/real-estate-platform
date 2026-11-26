import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PropertySearchBar } from "@/components/search/PropertySearchBar";
import { PropertyFilters } from "@/components/search/PropertyFilters";
import { PropertyResults } from "./PropertyResults";

const description =
  "Browse apartments, villas, independent houses, plots, and commercial spaces for sale.";

export const metadata: Metadata = {
  title: "Browse Properties",
  description,
  alternates: { canonical: "/properties" },
  openGraph: { title: "Browse Properties", description, url: "/properties" },
};

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Container className="py-12">
      <h1 className="mb-6 text-2xl font-bold text-foreground">Browse Properties</h1>
      <Suspense fallback={<p className="text-sm text-foreground-muted">Loading...</p>}>
        <div className="flex flex-col gap-4">
          <PropertySearchBar />
          <PropertyFilters />
          <PropertyResults searchParams={searchParams} />
        </div>
      </Suspense>
    </Container>
  );
}
