import { HomeHero } from "@/components/sections/HomeHero";
import { StatsSection } from "@/components/sections/StatsSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LatestBlog } from "@/components/sections/LatestBlog";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsSection />
      <AboutPreview />
      <FeaturedPortfolio />
      <WhyChooseUs />
      <TestimonialsSection />
      <LatestBlog />
      <CTASection />
    </>
  );
}
