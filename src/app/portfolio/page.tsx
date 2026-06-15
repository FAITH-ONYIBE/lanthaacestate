import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CTASection } from "@/components/sections/CTASection";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore lanthaacestate's portfolio of completed, ongoing, and available developments — from waterfront villas to landmark towers and offices.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="A Portfolio Built On"
        highlight="Architectural Ambition"
        description="From waterfront villas to landmark towers, each project in our portfolio reflects a commitment to design, durability, and place."
        image={images.heroPortfolio}
        breadcrumb="Portfolio"
      />
      <PortfolioGrid />
      <CTASection
        eyebrow="Have a Site in Mind?"
        title="Let's Discuss Your"
        highlight="Next Development"
        description="From feasibility through to delivery, our team can help shape your next project — get in touch to start the conversation."
      />
    </>
  );
}
