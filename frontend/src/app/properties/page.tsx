import { Suspense } from "react";
import type { Metadata } from "next";
import { Building2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HomeBackground } from "@/components/home/HomeBackground";
import { Reveal } from "@/components/motion/Reveal";
import { PageLoader } from "@/components/ui/page-loader";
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
    <div className="relative isolate min-h-[calc(100vh-4rem)]">
      <HomeBackground />

      <Container className="flex flex-col gap-6 py-8 sm:py-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border-[5px] border-white bg-gradient-to-br from-navy via-navy to-emerald px-6 py-7 text-white shadow-[0_18px_48px_-18px_rgba(23,59,101,0.28)] ring-1 ring-border/60 sm:px-8 sm:py-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/20 blur-3xl"
            />
            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
                  <ShieldCheck className="size-3.5" />
                  Verified Owners · Zero Brokerage
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  Browse Properties
                </h1>
                <p className="mt-1.5 max-w-xl text-sm text-white/80">
                  Explore apartments, villas, independent houses, plots, and commercial spaces — straight from the owner.
                </p>
              </div>
              <div className="hidden items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-medium text-white/90 backdrop-blur-sm sm:flex">
                <Building2 className="size-4 text-gold" />
                <span>Direct owner contact</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Suspense fallback={<PageLoader label="Loading properties..." />}>
          <div className="flex flex-col gap-4">
            <PropertySearchBar />
            <PropertyFilters />
            <PropertyResults searchParams={searchParams} />
          </div>
        </Suspense>
      </Container>
    </div>
  );
}
