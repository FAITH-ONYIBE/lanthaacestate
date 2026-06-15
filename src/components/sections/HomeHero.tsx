import Image from "next/image";
import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { company, stats } from "@/data/company";
import { images } from "@/data/images";

const agentAvatars = [images.personAna, images.personDaniel, images.personMei];

/**
 * Home page hero: dark-navy, full-width, two-column layout pairing the
 * headline + CTAs with a framed hero photograph and a floating stat card —
 * the site's signature "blueprint" motif applied at the largest scale.
 */
export function HomeHero() {
  const properties = stats.find((stat) => stat.id === "properties") ?? stats[0]!;
  const years = stats.find((stat) => stat.id === "years") ?? stats[0]!;

  return (
    <section className="bp-grid relative overflow-hidden bg-navy-900 pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="bp-eyebrow text-orange-400">{company.legalName}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              Building <span className="text-orange-500">Exceptional Spaces</span> For Modern
              Living
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              {company.description}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/properties" size="lg">
                View Properties
              </Button>
             
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {agentAvatars.map((src, i) => (
                  <div
                    key={src}
                    className="relative size-11 overflow-hidden rounded-full border-2 border-navy-900"
                    style={{ zIndex: agentAvatars.length - i }}
                  >
                    <Image src={src} alt="" fill className="object-cover" sizes="44px" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-300">
                <span className="font-display text-lg text-orange-400">+{years.value}</span>{" "}
                Years of trusted local expertise
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal from="right" delay={0.1}>
          <div className="bp-frame relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src={images.heroHome}
                alt="Modern luxury residence developed by lanthaacestate"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-6 flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-lifted)] sm:-left-10 sm:p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-orange-400">
                <Building2 className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-2xl text-navy-900 sm:text-3xl">
                  <AnimatedCounter value={properties.value} suffix={properties.suffix} />
                </p>
                <p className="text-sm text-slate-500">{properties.label}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
