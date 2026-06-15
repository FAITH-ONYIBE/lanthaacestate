import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Ruler, Tag, User, PencilRuler } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { StatusBadge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { getPortfolioProject, portfolioProjects } from "@/data/portfolio";

interface PortfolioDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.excerpt,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      images: [{ url: project.image }],
    },
  };
}

const detailItems = (project: NonNullable<ReturnType<typeof getPortfolioProject>>) => [
  { icon: MapPin, label: "Location", value: project.location },
  { icon: Tag, label: "Category", value: project.category },
  { icon: Calendar, label: "Year", value: project.year },
  { icon: Ruler, label: "Size", value: project.size },
  ...(project.client ? [{ icon: User, label: "Client", value: project.client }] : []),
  ...(project.architect ? [{ icon: PencilRuler, label: "Architect", value: project.architect }] : []),
];

export default async function PortfolioDetailPage({ params }: PortfolioDetailPageProps) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.excerpt}
        image={project.image}
        breadcrumb={project.title}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1fr_22rem] lg:gap-12">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <StatusBadge status={project.status} />
                <span className="text-sm uppercase tracking-wider text-slate-500">
                  {project.year}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-2xl text-navy-900 sm:text-3xl">
                Project Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {project.description}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {project.gallery.slice(1).map((image, index) => (
                  <div key={image + index} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
                    <Image
                      src={image}
                      alt={`${project.title} — interior view ${index + 1}`}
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
              <h3 className="bp-eyebrow text-orange-600">Project Details</h3>
              <ul className="mt-6 space-y-5">
                {detailItems(project).map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <item.icon className="mt-0.5 size-5 shrink-0 text-orange-500" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">{item.label}</p>
                      <p className="text-sm font-medium text-navy-900">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Interested?"
        title="Talk To Us About"
        highlight="This Project"
        description="Whether you're exploring a similar build or want to know more about this development, our team is happy to walk you through it."
      />
    </>
  );
}
