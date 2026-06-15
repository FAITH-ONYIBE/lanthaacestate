"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { portfolioProjects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(portfolioProjects.map((p) => p.category)))];

/**
 * Portfolio listing with a lightweight category filter. Lives on the
 * Portfolio page beneath the page hero.
 */
export function PortfolioGrid() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? portfolioProjects : portfolioProjects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section className="bg-mist-50 py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active === category}
              onClick={() => setActive(category)}
              className={cn(
                "rounded-sm px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-200",
                active === category
                  ? "bg-navy-900 text-white"
                  : "bg-white text-slate-600 hover:bg-navy-900 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={(index % 3) * 0.08}>
              <PortfolioCard project={project} />
            </Reveal>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-slate-500">No projects found in this category.</p>
        )}
      </Container>
    </section>
  );
}
