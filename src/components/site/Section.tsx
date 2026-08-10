import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { ButtonLink, ConsultationButton } from "./CTAButton";

export function Section({
  children,
  tone = "default",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "default" | "surface" | "navy";
  className?: string;
  id?: string;
}) {
  const tones = {
    default: "bg-background",
    surface: "bg-surface",
    navy: "bg-navy text-navy-foreground",
  } as const;
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24 lg:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "light" }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.2em] ${
        tone === "light" ? "text-navy-foreground/60" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "default",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  tone?: "default" | "light";
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`mt-3 text-3xl font-bold text-balance-tight md:text-[2.6rem] md:leading-[1.1] ${
          tone === "light" ? "text-navy-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <div
          className={`mt-5 space-y-4 text-[17px] leading-relaxed ${
            tone === "light" ? "text-navy-foreground/70" : "text-muted-foreground"
          }`}
        >
          {intro}
        </div>
      ) : null}
    </div>
  );
}

export function FeatureList({ items, tone = "default" }: { items: string[]; tone?: "default" | "light" }) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check
            className={`mt-0.5 size-4 shrink-0 ${tone === "light" ? "text-accent" : "text-accent"}`}
            aria-hidden="true"
          />
          <span
            className={`text-sm ${tone === "light" ? "text-navy-foreground/80" : "text-muted-foreground"}`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CTASection({
  headline = "Let's make your technology work better.",
  text = "Whether you need a new network, ongoing IT support, a better website, or help planning your next technology upgrade, KiNG Technology Solutions can help.",
}: {
  headline?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-balance-tight text-navy-foreground md:text-[2.6rem] md:leading-[1.1]">
            {headline}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-navy-foreground/70">{text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ConsultationButton size="lg" />
            <ButtonLink to="/contact" variant="light" size="lg">
              Contact KiNG
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-navy text-navy-foreground">
      <div className="absolute inset-0 grid-lines opacity-35" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold text-balance-tight text-navy-foreground md:text-6xl md:leading-[1.05]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/70">{subtitle}</p>
        {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
