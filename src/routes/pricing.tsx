import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { ConsultationButton } from "../components/site/CTAButton";
import { CTASection, PageHero, Section, SectionHeading } from "../components/site/Section";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing | Managed IT, Networking & Website Projects | KiNG" },
      {
        name: "description",
        content:
          "Transparent starting prices for network assessments, managed IT support, website projects, and network installations for small businesses.",
      },
      { property: "og:title", content: "KiNG Technology Solutions Pricing" },
      {
        property: "og:description",
        content:
          "Starting prices for network assessments, managed IT, websites, and network projects — scoped to your business.",
      },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

const plans = [
  {
    name: "Network Assessment",
    price: "$299",
    note: "One-time",
    items: [
      "Network evaluation",
      "Wi-Fi assessment",
      "Security review",
      "Infrastructure review",
      "Written recommendations",
    ],
    cta: "Book an Assessment",
    featured: false,
  },
  {
    name: "Managed IT",
    price: "Starting at $399",
    note: "Per month",
    items: [
      "Remote IT support",
      "Device management",
      "Network monitoring",
      "Microsoft 365 administration",
      "Security management",
    ],
    cta: "Discuss Managed IT",
    featured: true,
  },
  {
    name: "Website Projects",
    price: "Starting at $1,500",
    note: "Per project",
    items: [
      "Professional design",
      "Mobile responsive",
      "SEO foundations",
      "Contact forms",
      "Hosting options",
    ],
    cta: "Start a Website Project",
    featured: false,
  },
  {
    name: "Network Projects",
    price: "Starting at $1,500",
    note: "Per project",
    items: [
      "Network design",
      "Equipment configuration",
      "Installation",
      "Wi-Fi",
      "Firewall",
      "Documentation",
    ],
    cta: "Plan Your Network",
    featured: false,
  },
];

function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear starting points, scoped to your business."
        subtitle="Pricing depends on the size of your business, your technology environment, and what you actually need. These are honest starting points — the final number comes from a conversation, not a calculator."
      >
        <ConsultationButton size="lg" />
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col rounded-xl border p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift ${
                p.featured
                  ? "border-accent bg-navy text-navy-foreground shadow-lift"
                  : "border-border bg-card shadow-card hover:border-accent/40"
              }`}
            >
              {p.featured ? (
                <span className="mb-4 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                  Most requested
                </span>
              ) : null}
              <h2
                className={`text-lg font-semibold ${p.featured ? "text-navy-foreground" : "text-foreground"}`}
              >
                {p.name}
              </h2>
              <p
                className={`mt-4 font-display text-3xl font-bold ${p.featured ? "text-navy-foreground" : "text-foreground"}`}
              >
                {p.price}
              </p>
              <p
                className={`mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                  p.featured ? "text-navy-foreground/55" : "text-muted-foreground"
                }`}
              >
                {p.note}
              </p>
              <ul
                className={`mt-7 flex-1 space-y-3 border-t pt-7 ${
                  p.featured ? "border-navy-foreground/20" : "border-border"
                }`}
              >
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span
                      className={`text-sm ${p.featured ? "text-navy-foreground/80" : "text-muted-foreground"}`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ConsultationButton
                  variant={p.featured ? "accent" : "outline"}
                  label={p.cta}
                  className="w-full"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <p className="rounded-xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground">
            Hardware, third-party software licenses, hosting, and other external services may be
            billed separately.
          </p>
          <p className="rounded-xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground">
            Every business is different. We'll recommend only what makes sense for your environment.
          </p>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="How We Scope"
          title="What determines your pricing."
          align="center"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            ["Business size", "The number of users, devices, and locations we're supporting."],
            [
              "Technology environment",
              "The age, condition, and complexity of your current systems.",
            ],
            ["Requirements", "Response expectations, security needs, and industry obligations."],
          ].map(([title, text]) => (
            <div key={title} className="border-t-2 border-accent/70 pt-6">
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        headline="Get a straightforward quote."
        text="Tell us about your business and current technology, and we'll put together a clear recommendation and price."
      />
    </>
  );
}
