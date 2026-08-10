import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink, ConsultationButton } from "../components/site/CTAButton";
import { CTASection, PageHero, Section, SectionHeading } from "../components/site/Section";

export const Route = createFileRoute("/networking")({
  head: () => ({
    meta: [
      { title: "Network Installation Chicago | Business Wi-Fi & UniFi | KiNG" },
      {
        name: "description",
        content:
          "Business Wi-Fi installation, UniFi deployments, firewall configuration, and small business networking in the Chicago area. Network assessments from $299.",
      },
      { property: "og:title", content: "Business Networking & Wi-Fi Installation | KiNG" },
      {
        property: "og:description",
        content:
          "Network design, UniFi installation, firewalls, VLANs, and monitoring for small businesses.",
      },
      { property: "og:url", content: "/networking" },
    ],
    links: [{ rel: "canonical", href: "/networking" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Business network installation and Wi-Fi design",
          provider: { "@type": "Organization", name: "KiNG Technology Solutions" },
          areaServed: "Chicago, Illinois",
          offers: {
            "@type": "Offer",
            name: "Network Assessment",
            price: "299",
            priceCurrency: "USD",
          },
        }),
      },
    ],
  }),
  component: NetworkingPage,
});

const services = [
  ["Business Wi-Fi", "Coverage designed around how your office actually uses it."],
  ["Network design", "Wired and wireless infrastructure planned before anything is installed."],
  ["UniFi installation", "Clean, standardized deployments with centralized management."],
  ["Firewall configuration", "Business-grade edge security, configured and documented."],
  ["VLANs", "Separation between staff, equipment, guests, and sensitive systems."],
  ["Guest Wi-Fi", "Isolated access for visitors that never touches your internal network."],
  ["VPN", "Secure remote access for staff working outside the office."],
  ["Network monitoring", "Visibility into outages and issues before they escalate."],
  ["Network documentation", "A written record of your network you actually own."],
  ["Network upgrades", "Modernizing aging switches, access points, and cabling."],
];

const phases = [
  ["Assess", "We evaluate your current network, coverage, equipment, and configuration."],
  ["Design", "We design the wired and wireless layout your business needs."],
  ["Deploy", "We install, configure, and document everything cleanly."],
  ["Manage", "We monitor and maintain the network as your business grows."],
];

function NetworkingPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Networking"
        title="Business networking that just works."
        subtitle="Network design, installation, Wi-Fi, and firewall configuration for small businesses across the Chicago area and Illinois."
      >
        <ConsultationButton size="lg" label="Request a Network Assessment — $299" />
        <ButtonLink to="/services" variant="light" size="lg">
          All Services
        </ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="Capabilities"
          title="Everything your network needs, handled properly."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, text]) => (
            <article
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
            >
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading
          eyebrow="Our Process"
          title="Assess → Design → Deploy → Manage"
          tone="light"
        />
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {phases.map(([title, text], i) => (
            <li key={title} className="relative border-t border-navy-foreground/20 pt-6">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-foreground">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-foreground/65">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Network Assessment — $299
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                A structured evaluation of your network, Wi-Fi coverage, equipment, and security
                configuration, delivered with written recommendations you can act on — with us or
                without us.
              </p>
            </div>
            <ConsultationButton size="lg" label="Request a Network Assessment" />
          </div>
        </div>
      </Section>

      <CTASection
        headline="Ready for a network you don't have to think about?"
        text="Tell us about your office, your square footage, and the problems you're seeing. We'll recommend the right path forward."
      />
    </>
  );
}
