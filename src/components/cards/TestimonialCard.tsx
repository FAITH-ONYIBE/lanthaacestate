import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-[var(--radius-card)] border border-line-200 bg-white p-8 shadow-[var(--shadow-card)]",
        className
      )}
    >
      <Quote className="size-8 text-orange-200" aria-hidden="true" />
      <div className="mt-4 flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-4",
              i < testimonial.rating ? "fill-orange-500 text-orange-500" : "fill-line-200 text-line-200"
            )}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-base leading-relaxed text-slate-600">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-6 flex items-center gap-4 border-t border-line-200 pt-6">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full">
          <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" sizes="48px" />
        </div>
        <div>
          <p className="font-display text-base text-navy-900">{testimonial.name}</p>
          <p className="text-sm text-slate-500">
            {testimonial.role} &middot; {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}
