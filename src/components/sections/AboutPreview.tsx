import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";
import { images } from "@/data/images";

/**
 * Introduces the company on the home page with a short narrative, a
 * mission / vision pairing, and a framed photograph — linking through to
 * the full About page for visitors who want the longer story.
 */
export function AboutPreview() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal from="left">
          <div className="bp-frame relative">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[var(--radius-card)] sm:aspect-[4/5]">
              <Image
                src={images.aboutMain}
                alt="lanthaacestate team reviewing architectural plans"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="About lanthaacestate"
              title="Two Decades of"
              highlight="Building With Intent"
            />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              {company.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-6 border-t border-line-200 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="bp-eyebrow text-orange-600">Our Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{company.mission}</p>
              </div>
              <div>
                <h3 className="bp-eyebrow text-orange-600">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{company.vision}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Button href="/about" className="mt-10">
              More About Us
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
