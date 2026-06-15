import {
  ShieldCheck,
  MapPin,
  HardHat,
  Users,
  FileCheck2,
  Building2,
  TrendingUp,
  KeyRound,
  Hammer,
  Map,
  type LucideProps,
} from "lucide-react";

const iconMap = {
  ShieldCheck,
  MapPin,
  HardHat,
  Users,
  FileCheck2,
  Building2,
  TrendingUp,
  KeyRound,
  Hammer,
  Map,
} as const;

export type IconName = keyof typeof iconMap;

/**
 * Resolves an icon name (stored as a string in data files so content stays
 * serialisable) to its lucide-react component.
 */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = iconMap[name as IconName] ?? ShieldCheck;
  return <Component {...props} />;
}
