import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { whyChooseUs } from "@/data/company";

/**
 * Dark "What you can expect from us" band — five value propositions, each
 * with a lucide icon, on the navy/blueprint-grid background that mirrors
 * the reference design's signature dark sections.
 */
export function WhyChooseUs() {
  return (
    <section className="bp-grid bg-navy-900 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="What You"
            highlight="Expect"
            description="Five commitments that shape how we design, build, and manage every property in our portfolio."
            tone="dark"
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseUs.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 5) * 0.06}>
              <div className="h-full rounded-[var(--radius-card)] border border-white/10 bg-navy-800/60 p-6 transition-colors duration-300 hover:border-orange-500/40">
                <span className="flex size-12 items-center justify-center rounded-sm bg-orange-500/15 text-orange-400">
                  <Icon name={item.icon} className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
