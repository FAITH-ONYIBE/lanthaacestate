import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  breadcrumb: string;
}

/**
 * Full-width dark-navy banner used at the top of every interior page, per
 * the brief's "every page must have its own dedicated hero" requirement.
 * Combines a background photograph with the blueprint grid texture and a
 * navy gradient for legibility.
 */
export function PageHero({ eyebrow, title, highlight, description, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover opacity-25"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/95 to-navy-900/70" />
      <div className="bp-grid absolute inset-0" />

      <Container className="relative py-24 sm:py-28 lg:py-32">
        <p className="bp-eyebrow text-orange-400">{eyebrow}</p>
        <h1 className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
          {title} {highlight && <span className="text-orange-500">{highlight}</span>}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
        <nav aria-label="Breadcrumb" className="mt-8 flex items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="transition-colors hover:text-orange-400">
            Home
          </Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span className="text-orange-400">{breadcrumb}</span>
        </nav>
      </Container>
    </section>
  );
}
