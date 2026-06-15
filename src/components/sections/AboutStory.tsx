import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";
import { images } from "@/data/images";

/**
 * The About page's opening narrative section — company story on one side,
 * a framed photograph with a "founded" marker on the other.
 */
export function AboutStory() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-1">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              title="A Track Record Built On"
              highlight="Quality & Trust"
            />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              {company.description}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Since {company.founded}, our team has grown from a small acquisitions desk into a
              full-service development and management studio — but the core discipline hasn&apos;t
              changed: rigorous site selection, honest budgeting, and a refusal to cut corners
              that show up years later.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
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
        </div>

        <Reveal from="right" className="order-1 lg:order-2">
          <div className="bp-frame relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src={images.aboutOffice}
                alt="lanthaacestate office and design studio"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 rounded-[var(--radius-card)] bg-navy-900 px-7 py-6 text-center shadow-[var(--shadow-lifted)] sm:-right-10">
              <p className="font-display text-3xl text-orange-400 sm:text-4xl">
                {company.founded}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-300">Founded</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
