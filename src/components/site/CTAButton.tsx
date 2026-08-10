import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Central consultation entry point. Today it routes to the contact form.
 * To add Calendly (or any scheduler) later, change CONSULTATION_HREF to the
 * external URL and this component will update everywhere on the site.
 */
export const CONSULTATION_ROUTE = "/contact" as const;

type Variant = "primary" | "accent" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-navy-muted hover:shadow-lift",
  accent: "bg-accent text-accent-foreground hover:brightness-110 hover:shadow-lift",
  outline: "border border-input bg-card text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:text-accent",
  light:
    "border border-navy-foreground/30 bg-navy-foreground/5 text-navy-foreground hover:bg-navy-foreground/15",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[15px]",
};

export function ButtonLink({
  to,
  hash,
  variant = "primary",
  size = "md",
  children,
  className = "",
}: {
  to: string;
  hash?: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ConsultationButton({
  variant = "accent",
  size = "md",
  label = "Schedule a Consultation",
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  label?: string;
  className?: string;
}) {
  return (
    <ButtonLink to={CONSULTATION_ROUTE} variant={variant} size={size} className={className}>
      {label}
    </ButtonLink>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: Size = "md") =>
  `${base} ${variants[variant]} ${sizes[size]}`;
