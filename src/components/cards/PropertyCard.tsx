import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Bath, MapPin, Ruler } from "lucide-react";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import type { Property } from "@/types";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] border border-line-200 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lifted)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={`${property.name} in ${property.location}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge>{property.type}</Badge>
          <StatusBadge status={property.status} />
        </div>
        {property.price && (
          <div className="absolute bottom-4 left-4 rounded-sm bg-white/95 px-3 py-1.5 text-sm font-semibold text-navy-900 backdrop-blur-sm">
            {property.price}
          </div>
        )}
        <div className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-orange-500 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-75">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl text-navy-900 transition-colors group-hover:text-orange-600">
          {property.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          {property.location}
        </p>
        <div className="mt-4 flex items-center gap-4 border-t border-line-200 pt-4 text-xs uppercase tracking-wider text-slate-500">
          {property.bedrooms !== undefined && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="size-4 text-orange-500" aria-hidden="true" />
              {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} Bed`}
            </span>
          )}
          {property.bathrooms !== undefined && (
            <span className="flex items-center gap-1.5">
              <Bath className="size-4 text-orange-500" aria-hidden="true" />
              {property.bathrooms} Bath
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Ruler className="size-4 text-orange-500" aria-hidden="true" />
            {property.size}
          </span>
        </div>
      </div>
    </Link>
  );
}
