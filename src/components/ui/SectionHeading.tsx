import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Renders a section's eyebrow label, headline (with an optional accent word),
 * and supporting copy. Used at the top of nearly every content section so
 * that heading rhythm stays consistent across pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "bp-eyebrow mb-4",
            isCenter && "justify-center",
            isDark ? "text-orange-400" : "text-orange-600"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]",
          isDark ? "text-white" : "text-navy-900"
        )}
      >
        {title}{" "}
        {highlight && <span className="text-orange-500">{highlight}</span>}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-slate-400" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
