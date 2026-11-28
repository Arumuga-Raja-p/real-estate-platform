import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { HomeHero } from "@/components/home/HomeHero";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { PopularCities } from "@/components/home/PopularCities";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Container className="flex flex-col gap-20 py-16 sm:gap-24 sm:py-20">
        <CategoryTiles />
        <Suspense fallback={<p className="text-sm text-foreground-muted">Loading listings...</p>}>
          <FeaturedProperties />
        </Suspense>
        <PopularCities />
        <HowItWorks />
        <WhyChooseUs />
        <HomeCTA />
        <Testimonials />
        <HomeFAQ />
      </Container>
    </>
  );
}
