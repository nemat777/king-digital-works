import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  Cctv,
  Globe,
  Handshake,
  MapPin,
  Network,
  Radar,
  ScrollText,
  ShieldCheck,
  Wifi,
  Wrench,
  Monitor,
  Building2,
  Scale,
  Calculator,
  Home as HomeIcon,
  Stethoscope,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { ButtonLink, ConsultationButton } from "../components/site/CTAButton";
import { CTASection, FeatureList, Section, SectionHeading } from "../components/site/Section";
import { NetworkVisual } from "../components/site/NetworkVisual";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KiNG Digital Works | Small Business IT Support & Networking" },
      {
        name: "description",
        content:
          "Managed IT services, business networking, websites, and security for small businesses in the Chicago area. Reliable technology support without an internal IT department.",
      },
      { property: "og:title", content: "KiNG Digital Works | Small Business IT & Networking" },
      {
        property: "og:description",
        content:
          "Reliable IT, networking, web, and security solutions for small businesses throughout the Chicago area.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const problems = [
  {
    icon: Wifi,
    title: "Unreliable Networks",
    text: "Slow or inconsistent Wi-Fi, outdated equipment, and poorly configured networks.",
  },
  {
    icon: Monitor,
    title: "IT Problems",
    text: "Computer, account, software, and technology issues taking time away from your business.",
  },
  {
    icon: ShieldCheck,
    title: "Security Risks",
    text: "Weak configurations, outdated systems, insufficient backups, and unnecessary exposure.",
  },
  {
    icon: Globe,
    title: "Outdated Websites",
    text: "Websites that don't represent your business or generate the results they should.",
  },
];

const services = [
  {
    icon: Wrench,
    title: "Managed IT",
    text: "Reliable technology support without hiring a full-time IT department.",
    items: [
      "Remote IT support",
      "Device management",
      "Microsoft 365 administration",
      "User onboarding/offboarding",
      "Software and system management",
      "Technology planning",
    ],
    cta: "Learn About Managed IT",
    to: "/services",
    hash: "managed-it",
  },
  {
    icon: Network,
    title: "Business Networking",
    text: "Fast, secure, reliable networks designed for your business.",
    items: [
      "Wi-Fi design",
      "Network installations",
      "Firewall configuration",
      "VLANs",
      "Network security",
      "Network monitoring",
      "UniFi deployments",
    ],
    cta: "Explore Networking",
    to: "/networking",
  },
  {
    icon: Globe,
    title: "Web Solutions",
    text: "Professional websites designed to represent your business and convert visitors into customers.",
    items: [
      "Website design",
      "Development",
      "Mobile optimization",
      "SEO foundations",
      "Hosting",
      "Maintenance",
    ],
    cta: "Explore Web Solutions",
    to: "/web-solutions",
  },
  {
    icon: Cctv,
    title: "Security & Technology",
    text: "Protect your business and keep your technology running reliably.",
    items: [
      "Security configuration",
      "Cameras",
      "Backups",
      "Access control",
      "Network security",
      "Technology assessments",
    ],
    cta: "Explore Security",
    to: "/services",
    hash: "security",
  },
];

const whyKing = [
  {
    icon: MapPin,
    title: "Local",
    text: "Based in the Chicago area and focused on helping local businesses.",
  },
  {
    icon: Radar,
    title: "Proactive",
    text: "We identify technology problems before they become business disruptions.",
  },
  {
    icon: ScrollText,
    title: "Transparent",
    text: "Clear recommendations, straightforward pricing, and no unnecessary technology.",
  },
  {
    icon: Handshake,
    title: "Personal",
    text: "You work directly with people who understand your business and your technology.",
  },
];

const steps = [
  {
    num: "01",
    title: "Discover",
    text: "We learn how your business operates and understand your current technology.",
  },
  {
    num: "02",
    title: "Assess",
    text: "We identify problems, risks, inefficiencies, and opportunities.",
  },
  {
    num: "03",
    title: "Improve",
    text: "We implement the right technology solutions for your business.",
  },
  {
    num: "04",
    title: "Support",
    text: "We continue managing and supporting your technology as your business grows.",
  },
];

const industries = [
  {
    icon: Stethoscope,
    title: "Dental & Medical",
    text: "Reliable networks, workstations, Wi-Fi, security, backups, and technology support for practices that can't afford downtime.",
    wide: true,
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    text: "Dependable day-to-day IT support for small offices that run on their technology.",
  },
  {
    icon: Scale,
    title: "Legal",
    text: "Secure file access, protected devices, and networks built for confidential work.",
  },
  {
    icon: Calculator,
    title: "Accounting",
    text: "Stable systems and backups that hold up through your busiest filing periods.",
  },
  {
    icon: HomeIcon,
    title: "Real Estate",
    text: "Mobile-friendly access, reliable Wi-Fi, and websites that support your listings.",
  },
  {
    icon: Building2,
    title: "Small Businesses",
    text: "Technology guidance and support for teams of roughly 5–50 employees.",
  },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <img
  src="/favicon.png"
  alt="KiNG Digital Works"
  className="mb-6 h-24 w-24 object-contain"
/>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/20 bg-navy-foreground/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-foreground/70">
              <Activity className="size-3.5 text-accent" aria-hidden="true" />
              Chicago Area Technology Partner
            </p>
            <h1 className="mt-6 text-4xl font-bold text-balance-tight text-navy-foreground md:text-6xl md:leading-[1.04]">
              Technology that works for your business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-foreground/70">
              KiNG Digital Works provides reliable IT, networking, web, and security
              solutions for small businesses throughout the Chicago area.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ConsultationButton size="lg" />
              <ButtonLink to="/services" variant="light" size="lg">
                Explore Services
              </ButtonLink>
            </div>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-navy-foreground/45">
              IT • Networking • Web • Security
            </p>
          </div>
          <NetworkVisual />
        </div>
      </section>

      {/* Problem */}
      <Section tone="default">
        <SectionHeading
          eyebrow="The Problem"
          title="Your technology shouldn't be another thing you have to worry about."
          intro={
            <>
              <p>
                Small businesses rely on technology for nearly everything they do. When the network
                goes down, Wi-Fi is unreliable, computers aren't working, or your website isn't
                performing, business slows down.
              </p>
              <p>
                KiNG Digital Works gives you a reliable technology partner without the cost
                and complexity of maintaining a large internal IT department.
              </p>
            </>
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <article
              key={p.title}
              className="rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift"
            >
              <p.icon className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section tone="surface" id="services">
        <SectionHeading
          eyebrow="Services"
          title="Technology solutions built around your business."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift md:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 place-items-center rounded-lg bg-navy text-navy-foreground">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold text-foreground">{s.title}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
              <div className="mt-6 border-t border-border pt-6">
                <FeatureList items={s.items} />
              </div>
              <div className="mt-7">
                <Link
                  to={s.to}
                  {...(s.hash ? { hash: s.hash } : {})}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-all hover:gap-2.5"
                >
                  {s.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Why KiNG */}
      <Section tone="default" id="why-king">
        <SectionHeading
          eyebrow="Why KiNG"
          title="A technology partner, not just another IT vendor."
        />
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyKing.map((f) => (
            <div key={f.title} className="border-t-2 border-accent/70 pt-6">
              <f.icon className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="navy">
        <SectionHeading eyebrow="How It Works" title="Simple technology support." tone="light" />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.num} className="border-t border-navy-foreground/20 pt-6">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                {s.num}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-foreground">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-foreground/65">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <ConsultationButton size="lg" label="Let's Talk About Your Technology" />
        </div>
      </Section>

      {/* Industries */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Industries"
          title="Technology for businesses that depend on it."
          intro={
            <p>
              We help practices and professional offices implement appropriate technology and
              security practices, and we coordinate with the compliance requirements your industry
              already follows.
            </p>
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <article
              key={i.title}
              className={`rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift ${
                i.wide ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <i.icon className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{i.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{i.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
