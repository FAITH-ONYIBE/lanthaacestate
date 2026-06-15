import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  icon?: boolean;
}

interface ButtonLinkProps extends ButtonBaseProps {
  href: string;
  onClick?: never;
  type?: never;
}

interface ButtonElementProps extends ButtonBaseProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
}

type ButtonProps = ButtonLinkProps | ButtonElementProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-orange-500 text-white hover:bg-orange-600 shadow-[0_8px_24px_-8px_rgba(242,113,26,0.55)]",
  secondary: "bg-navy-900 text-white hover:bg-navy-800",
  outline:
    "border border-white/30 text-white hover:bg-white hover:text-navy-900 hover:border-white",
  ghost: "text-navy-900 hover:text-orange-500",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold tracking-wide transition-all duration-300 ease-[var(--ease-premium)] focus-visible:outline-2 focus-visible:outline-offset-2";

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, icon = true } = props;
  const classes = cn(base, variantStyles[variant], sizeStyles[size], className);

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={cn(classes, "group")}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={cn(classes, "group")}
    >
      {content}
    </button>
  );
}
