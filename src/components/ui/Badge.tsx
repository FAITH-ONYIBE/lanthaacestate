import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm bg-navy-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm",
        className
      )}
    >
      {children}
    </span>
  );
}

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-navy-900/90 text-white",
  Available: "bg-orange-500 text-white",
  Ongoing: "bg-white/90 text-navy-900",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm",
        statusStyles[status]
      )}
    >
      {status}
    </span>
  );
}
