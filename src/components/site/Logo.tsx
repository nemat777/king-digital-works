import { Link } from "@tanstack/react-router";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5"
      aria-label="KiNG Technology Solutions — home"
    >
      <span
        className={`grid size-9 place-items-center rounded-md border font-display text-sm font-bold tracking-tight transition-colors ${
          tone === "light"
            ? "border-navy-foreground/25 bg-navy-foreground/10 text-navy-foreground"
            : "border-border bg-navy text-navy-foreground"
        }`}
        aria-hidden="true"
      >
        K
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-bold tracking-tight ${
            tone === "light" ? "text-navy-foreground" : "text-foreground"
          }`}
        >
          KiNG
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
            tone === "light" ? "text-navy-foreground/60" : "text-muted-foreground"
          }`}
        >
          Technology Solutions
        </span>
      </span>
    </Link>
  );
}
