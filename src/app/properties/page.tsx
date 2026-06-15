import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PropertiesGrid } from "@/components/sections/PropertiesGrid";
import { CTASection } from "@/components/sections/CTASection";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse available properties from lanthaacestate — filter by type, location, and status to find villas, apartments, townhouses, and more.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Available Properties"
        title="Find Your Place In Our"
        highlight="Growing Portfolio"
        description="From waterfront villas to downtown lofts, explore properties available across our portfolio and filter by what matters most to you."
        image={images.heroProperties}
        breadcrumb="Properties"
      />
      <PropertiesGrid />
      <CTASection
        eyebrow="Need Help Deciding?"
        title="Speak With Our"
        highlight="Property Team"
        description="Our team can walk you through availability, pricing, and timelines for any property in our portfolio."
      />
    </>
  );
}
