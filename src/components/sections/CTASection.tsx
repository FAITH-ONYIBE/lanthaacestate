import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * Strong closing call-to-action band used on the home page (and reusable
 * across interior pages). Dark navy with the blueprint grid texture, a
 * centered headline, and one or two CTA buttons.
 */
export function CTASection({
  eyebrow = "Let's Talk",
  title = "Let's Build Your",
  highlight = "Future Together",
  description = "Whether you're investing, buying, or partnering on a new development, our team is ready to help you take the next step.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  secondaryLabel = "View Properties",
  secondaryHref = "/properties",
}: CTASectionProps) {
  return (
    <section className="bp-grid relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-orange-500/10 blur-3xl" />
      <Container className="relative text-center">
        <Reveal>
          <p className="bp-eyebrow justify-center text-orange-400">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
            {title} <span className="text-orange-500">{highlight}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="outline" size="lg" icon={false}>
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
