import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink, ConsultationButton } from "../components/site/CTAButton";
import { CTASection, FeatureList, PageHero, Section, SectionHeading } from "../components/site/Section";

export const Route = createFileRoute("/web-solutions")({
  head: () => ({
    meta: [
      { title: "Website Design Chicago | Small Business Web Development | KiNG" },
      {
        name: "description",
        content:
          "Professional website design and development for small businesses. Responsive builds, SEO foundations, hosting, and maintenance. Websites starting at $1,500.",
      },
      { property: "og:title", content: "Business Website Design & Development | KiNG" },
      {
        property: "og:description",
        content:
          "A website that works as hard as your business does — fast, responsive, and built on solid SEO foundations.",
      },
      { property: "og:url", content: "/web-solutions" },
    ],
    links: [{ rel: "canonical", href: "/web-solutions" }],
  }),
  component: WebSolutionsPage,
});

const capabilities = [
  ["Custom design", "A site designed around your business — not a recycled template."],
  ["Responsive development", "Built mobile-first and tested across phones, tablets, and desktop."],
  ["SEO foundations", "Clean structure, metadata, sitemaps, and semantic markup from day one."],
  ["Performance", "Fast page loads, optimized assets, and lean code."],
  ["Analytics", "Measurement set up so you can see what the site is actually doing."],
  ["Hosting", "Reliable hosting options configured and managed for you."],
  ["Maintenance", "Ongoing updates, fixes, and content changes as your business evolves."],
];

function WebSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Web Solutions"
        title="A website that works as hard as your business does."
        subtitle="Professional websites for small businesses — designed to represent your work accurately and turn visitors into calls, forms, and appointments."
      >
        <ConsultationButton size="lg" label="Start Your Website Project" />
        <ButtonLink to="/pricing" variant="light" size="lg">
          View Pricing
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="What's Included"
            title="Everything a business website should have."
            intro={
              <p>
                We build sites the way we build networks: planned first, documented, and maintained
                afterward.
              </p>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {capabilities.map(([title, text]) => (
              <article
                key={title}
                className="rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
              >
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Website Projects
              </p>
              <p className="mt-4 font-display text-4xl font-bold text-foreground">
                Starting at $1,500
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Final pricing depends on the number of pages, functionality, and content needs. We
                scope it clearly before any work begins.
              </p>
              <div className="mt-8">
                <ConsultationButton size="lg" label="Start Your Website Project" />
              </div>
            </div>
            <FeatureList
              items={[
                "Professional design",
                "Mobile responsive",
                "SEO foundations",
                "Contact forms",
                "Hosting options",
                "Ongoing maintenance",
              ]}
            />
          </div>
        </div>
      </Section>

      <CTASection
        headline="Let's build a site your business can stand behind."
        text="Send us your current site — or a description of what you need — and we'll outline a clear plan and scope."
      />
    </>
  );
}
