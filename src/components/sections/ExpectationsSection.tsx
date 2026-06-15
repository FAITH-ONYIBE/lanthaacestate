import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { expectations } from "@/data/company";
import { images } from "@/data/images";

/**
 * "What You Expect From Us" — three commitments paired with photography,
 * presented on a dark navy band. Mirrors the reference design's stat-strip
 * + expectations pattern.
 */
export function ExpectationsSection() {
  return (
    <section className="bp-grid bg-navy-900 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What We Promise"
            title="What You"
            highlight="Expect"
            description="From the first conversation to long after handover, here's what working with lanthaacestate looks like."
            tone="dark"
          />
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 sm:grid-cols-3">
          {expectations.map((item, index) => {
            const image = images[item.image as keyof typeof images];
            return (
              <Reveal as="li" key={item.title} delay={index * 0.08} className="bg-navy-900">
                <div className="flex h-full flex-col">
                  <div className="px-8 pt-8">
                    <h3 className="font-display text-xl text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <div className="relative mt-6 aspect-[4/3] w-full">
                    <Image
                      src={image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
