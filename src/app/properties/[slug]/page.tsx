import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Ruler, MapPin, Tag, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProperty, properties } from "@/data/properties";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) return {};

  return {
    title: property.name,
    description: property.description,
    openGraph: {
      title: property.name,
      description: property.description,
      images: [{ url: property.image }],
    },
  };
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={property.type}
        title={property.name}
        description={property.description}
        image={property.image}
        breadcrumb={property.name}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1fr_22rem] lg:gap-12">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={property.status} />
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="size-4 text-orange-500" aria-hidden="true" />
                  {property.location}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-6 flex flex-wrap items-center gap-6 rounded-[var(--radius-card)] border border-line-200 bg-mist-50 p-6">
                {property.bedrooms !== undefined && (
                  <div className="flex items-center gap-2.5">
                    <BedDouble className="size-5 text-orange-500" aria-hidden="true" />
                    <span className="text-sm font-medium text-navy-900">
                      {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} Bedrooms`}
                    </span>
                  </div>
                )}
                {property.bathrooms !== undefined && (
                  <div className="flex items-center gap-2.5">
                    <Bath className="size-5 text-orange-500" aria-hidden="true" />
                    <span className="text-sm font-medium text-navy-900">
                      {property.bathrooms} Bathrooms
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2.5">
                  <Ruler className="size-5 text-orange-500" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy-900">{property.size}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Tag className="size-5 text-orange-500" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy-900">{property.type}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-10 font-display text-2xl text-navy-900 sm:text-3xl">
                About This Property
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {property.description}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="mt-10 font-display text-xl text-navy-900">Key Features</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {property.gallery.slice(1).map((image, index) => (
                  <div
                    key={image + index}
                    className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]"
                  >
                    <Image
                      src={image}
                      alt={`${property.name} — interior view ${index + 1}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal from="right" className="lg:sticky lg:top-28 lg:self-start">
            <aside className="rounded-[var(--radius-card)] border border-line-200 bg-mist-50 p-8">
              {property.price && (
                <>
                  <p className="text-xs uppercase tracking-wider text-slate-500">Price</p>
                  <p className="mt-1 font-display text-3xl text-navy-900">{property.price}</p>
                </>
              )}
              <h3 className="bp-eyebrow mt-6 text-orange-600">Interested in this property?</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Send us an enquiry and a member of our team will get back to you with availability,
                pricing details, and a private viewing.
              </p>
              <Button href="/contact" className="mt-6 w-full justify-center">
                Enquire Now
              </Button>
            </aside>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Not Quite Right?"
        title="Explore More Of Our"
        highlight="Available Properties"
        description="Browse our full property listings to find one that fits your needs and timeline."
        primaryLabel="View Properties"
        primaryHref="/properties"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
