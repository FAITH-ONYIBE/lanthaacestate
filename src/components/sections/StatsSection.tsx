import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/company";

/**
 * A row of animated counters showcasing company achievements. Sits on a
 * plain white background so it reads as a confident "proof point" strip
 * between the hero and the richer content sections.
 */
export function StatsSection() {
  return (
    <section className="border-b border-line-200 bg-white py-14 sm:py-16">
      <Container>
        <ul className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat, index) => (
            <Reveal as="li" key={stat.id} delay={index * 0.05} className="text-center sm:text-left">
              <p className="font-display text-4xl text-navy-900 sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-500 sm:text-base">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
