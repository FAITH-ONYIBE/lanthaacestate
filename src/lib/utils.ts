import { clsx, type ClassValue } from "clsx";

/**
 * Combine conditional class names. A thin wrapper around clsx so we have a
 * single import path if we ever introduce tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a number with thousands separators, used by the animated counters.
 */
export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
