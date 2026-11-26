import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { HomeHero } from "@/components/home/HomeHero";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { HomeCTA } from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <Container className="flex flex-col gap-12 py-8">
      <HomeHero />
      <Suspense fallback={<p className="text-sm text-foreground-muted">Loading listings...</p>}>
        <FeaturedProperties />
      </Suspense>
      <HomeCTA />
    </Container>
  );
}
