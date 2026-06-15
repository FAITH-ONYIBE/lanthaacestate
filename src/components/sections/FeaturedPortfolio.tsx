import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { portfolioProjects } from "@/data/portfolio";

/**
 * Showcases a curated selection of completed, ongoing, and available
 * projects on the home page, linking through to the full Portfolio page.
 */
export function FeaturedPortfolio() {
  const featured = portfolioProjects.slice(0, 6);

  return (
    <section className="bg-mist-50 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our Portfolio"
              title="Selected Projects,"
              highlight="Built to Last"
              description="A snapshot of the developments that define our portfolio — from waterfront villas to landmark towers."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/portfolio" variant="ghost" className="shrink-0">
              View All Portfolio
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={(index % 3) * 0.08}>
              <PortfolioCard project={project} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
