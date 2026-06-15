"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PropertyCard } from "@/components/cards/PropertyCard";
import { properties, propertyTypes, propertyLocations, propertyStatuses } from "@/data/properties";

const ALL = "All";

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-sm border border-line-200 bg-white px-4 py-3 text-sm text-navy-900 transition-colors duration-200 focus-visible:border-orange-500"
      >
        <option value={ALL}>All {label}s</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Properties listing with type / location / status filters, per the brief's
 * Properties page requirements.
 */
export function PropertiesGrid() {
  const [type, setType] = useState(ALL);
  const [location, setLocation] = useState(ALL);
  const [status, setStatus] = useState(ALL);

  const filtered = useMemo(
    () =>
      properties.filter(
        (property) =>
          (type === ALL || property.type === type) &&
          (location === ALL || property.location === location) &&
          (status === ALL || property.status === status)
      ),
    [type, location, status]
  );

  const hasActiveFilters = type !== ALL || location !== ALL || status !== ALL;

  const reset = () => {
    setType(ALL);
    setLocation(ALL);
    setStatus(ALL);
  };

  return (
    <section className="bg-mist-50 py-20 sm:py-28">
      <Container>
        <div className="rounded-[var(--radius-card)] border border-line-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex items-center gap-2 text-navy-900">
            <SlidersHorizontal className="size-4 text-orange-500" aria-hidden="true" />
            <h2 className="font-display text-lg">Filter Properties</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <FilterSelect label="Type" value={type} options={propertyTypes} onChange={setType} />
            <FilterSelect label="Location" value={location} options={propertyLocations} onChange={setLocation} />
            <FilterSelect label="Status" value={status} options={propertyStatuses} onChange={setStatus} />
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={reset}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700"
            >
              <X className="size-4" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Showing <span className="font-semibold text-navy-900">{filtered.length}</span> of{" "}
          {properties.length} properties
        </p>

        <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, index) => (
            <Reveal as="li" key={property.slug} delay={(index % 3) * 0.08}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-slate-500">
            No properties match your filters. Try adjusting them above.
          </p>
        )}
      </Container>
    </section>
  );
}
