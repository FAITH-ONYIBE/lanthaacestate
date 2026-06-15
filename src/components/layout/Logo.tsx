import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
}

/**
 * Wordmark + a small geometric "elevation" mark — three bars of ascending
 * height, echoing the brand's architectural/blueprint signature.
 */
export function Logo({ className, markClassName }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className={cn("h-7 w-7 shrink-0", markClassName)}
        aria-hidden="true"
      >
        <rect x="2" y="18" width="6" height="12" fill="currentColor" opacity="0.55" />
        <rect x="13" y="10" width="6" height="20" fill="currentColor" />
        <rect x="24" y="2" width="6" height="28" fill="var(--color-orange-500)" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        lanthaacestate
      </span>
    </span>
  );
}
