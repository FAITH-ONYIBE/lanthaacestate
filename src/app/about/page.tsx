import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { AboutStory } from "@/components/sections/AboutStory";
import { StatsSection } from "@/components/sections/StatsSection";
import { ExpectationsSection } from "@/components/sections/ExpectationsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTASection } from "@/components/sections/CTASection";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about lanthaacestate's history, mission, and the values that guide every development, investment, and management project we undertake.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Designing The Future,"
        highlight="One Site at a Time"
        description="lanthaacestate is a real estate development and investment studio dedicated to creating spaces of lasting value — for residents, tenants, and investors alike."
        image={images.heroAbout}
        breadcrumb="About Us"
      />
      <AboutStory />
      <StatsSection />
      <ExpectationsSection />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
