import { createFileRoute } from "@tanstack/react-router";
import { Cctv, Globe, Network, Wrench } from "lucide-react";
import { ButtonLink, ConsultationButton } from "../components/site/CTAButton";
import { CTASection, FeatureList, PageHero, Section, SectionHeading } from "../components/site/Section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Services Chicago | Managed IT, Networking & Security | KiNG" },
      {
        name: "description",
        content:
          "Small business IT support, network installation, website development, and security services from KiNG Technology Solutions in the Chicago area.",
      },
      { property: "og:title", content: "Technology Services for Small Businesses | KiNG" },
      {
        property: "og:description",
        content:
          "From one-time projects to ongoing IT management, KiNG provides the technology expertise your business needs.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const sections = [
  {
    id: "managed-it",
    icon: Wrench,
    eyebrow: "Managed IT",
    title: "Ongoing IT support for teams without an IT department.",
    text: "We handle the day-to-day technology work so your team can focus on clients, patients, and cases instead of troubleshooting.",
    items: [
      "Remote support",
      "Device management",
      "User management",
      "Microsoft 365",
      "Software management",
      "Security",
      "Backup monitoring",
      "Technology planning",
    ],
    cta: "Talk About Managed IT",
  },
  {
    id: "networking",
    icon: Network,
    eyebrow: "Networking",
    title: "Networks designed, deployed, and documented properly.",
    text: "Business-grade Wi-Fi and wired infrastructure that stays fast and predictable as your office grows.",
    items: [
      "Network assessments",
      "Wi-Fi design",
      "UniFi deployments",
      "Firewall configuration",
      "VLANs",
      "VPNs",
      "Network monitoring",
      "Network documentation",
    ],
    cta: "Request a Network Assessment",
    to: "/networking",
  },
  {
    id: "web",
    icon: Globe,
    eyebrow: "Web Solutions",
    title: "Websites built to represent your business well.",
    text: "Fast, accessible, mobile-first websites with the SEO fundamentals in place from day one.",
    items: [
      "Website design",
      "Website development",
      "Mobile optimization",
      "SEO foundations",
      "Hosting",
      "Maintenance",
      "Performance optimization",
    ],
    cta: "Start a Website Project",
    to: "/web-solutions",
  },
  {
    id: "security",
    icon: Cctv,
    eyebrow: "Security & Cameras",
    title: "Sensible protection for your systems and your space.",
    text: "Practical security work: hardened configurations, verified backups, and camera and access systems that are actually maintained.",
    items: [
      "Network security",
      "Firewall configuration",
      "Camera systems",
      "Access control",
      "Backup strategy",
      "Security assessments",
    ],
    cta: "Discuss Security",
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology services for modern small businesses."
        subtitle="From one-time projects to ongoing IT management, KiNG provides the technology expertise your business needs."
      >
        <ConsultationButton size="lg" />
        <ButtonLink to="/pricing" variant="light" size="lg">
          View Pricing
        </ButtonLink>
      </PageHero>

      {sections.map((s, idx) => (
        <Section key={s.id} id={s.id} tone={idx % 2 === 0 ? "default" : "surface"}>
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="grid size-12 place-items-center rounded-lg bg-navy text-navy-foreground">
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <SectionHeading eyebrow={s.eyebrow} title={s.title} intro={<p>{s.text}</p>} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-7 shadow-card md:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                What's included
              </h3>
              <div className="mt-6">
                <FeatureList items={s.items} />
              </div>
              <div className="mt-8">
                {s.to ? (
                  <ButtonLink to={s.to} variant="primary">
                    {s.cta}
                  </ButtonLink>
                ) : (
                  <ConsultationButton variant="primary" label={s.cta} />
                )}
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CTASection />
    </>
  );
}
