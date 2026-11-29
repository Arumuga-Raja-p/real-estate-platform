import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeBackground } from "@/components/home/HomeBackground";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { PopularCities } from "@/components/home/PopularCities";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PlatformFeatures } from "@/components/home/PlatformFeatures";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Testimonials } from "@/components/home/Testimonials";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export default function Home() {
  return (
    <div className="relative isolate">
      <HomeBackground />
      <SmoothScroll />
      <HomeHero />
      <Container className="flex flex-col gap-20 pb-16 sm:gap-24 sm:pb-20">
        <div className="relative z-10 mt-6 sm:-mt-18">
          <CategoryTiles />
        </div>
        <Suspense fallback={<p className="text-sm text-foreground-muted">Loading listings...</p>}>
        <PlatformFeatures />
        <FeaturedProperties />
        </Suspense>
        <PopularCities />
        <HowItWorks />
        <WhyChooseUs />
        <HomeCTA />
        <Testimonials />
      </Container>
    </div>
  );
}
