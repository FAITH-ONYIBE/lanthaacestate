import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import type { PortfolioProject } from "@/types";

export function PortfolioCard({ project }: { project: PortfolioProject }) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] border border-line-200 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lifted)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.location}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge>{project.category}</Badge>
          <StatusBadge status={project.status} />
        </div>
        <div className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-orange-500 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-75">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl text-navy-900 transition-colors group-hover:text-orange-600">
          {project.title}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          {project.location}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.excerpt}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line-200 pt-4 text-xs uppercase tracking-wider text-slate-500">
          <span>{project.year}</span>
          <span>{project.size}</span>
        </div>
      </div>
    </Link>
  );
}
