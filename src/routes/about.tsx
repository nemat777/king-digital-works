import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink, ConsultationButton } from "../components/site/CTAButton";
import { CTASection, PageHero, Section, SectionHeading } from "../components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KiNG Technology Solutions | Founder Kian Nematollahi" },
      {
        name: "description",
        content:
          "KiNG Technology Solutions was founded by Kian Nematollahi to give small businesses reliable, thoughtful technology support without a large IT organization.",
      },
      { property: "og:title", content: "About KiNG Technology Solutions" },
      {
        property: "og:description",
        content:
          "Technology should make your business easier, not harder. Meet the founder behind KiNG Technology Solutions.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Technology should make your business easier, not harder."
        subtitle="KiNG Technology Solutions is a Chicago-area technology company helping small businesses build and maintain technology they can rely on."
      >
        <ConsultationButton size="lg" />
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="rounded-2xl border border-border bg-navy p-8 text-navy-foreground shadow-card">
              <span
                className="grid size-16 place-items-center rounded-xl border border-navy-foreground/20 bg-navy-foreground/10 font-display text-2xl font-bold"
                aria-hidden="true"
              >
                KN
              </span>
              <h2 className="mt-6 text-xl font-semibold text-navy-foreground">
                Kian Nematollahi
              </h2>
              <p className="mt-1.5 text-sm font-medium text-accent">Founder &amp; CEO</p>
              <p className="mt-5 text-sm leading-relaxed text-navy-foreground/65">
                Kian is the founder of KiNG Technology Solutions and the primary point of contact
                for every client engagement.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Founder"
              title="Built around how small businesses actually work."
              intro={
                <>
                  <p>
                    Kian Nematollahi founded KiNG Technology Solutions to give small businesses a
                    technology partner they can call directly. His focus is on the fundamentals that
                    keep an office running: well-designed networks, dependable Wi-Fi, managed
                    devices, sound security practices, and websites that represent the business
                    accurately.
                  </p>
                  <p>
                    He works hands-on with each client — assessing the current environment,
                    explaining recommendations in plain language, implementing the work, and staying
                    involved afterward. The goal is not to sell equipment or add complexity, but to
                    put the right technology in place and keep it working.
                  </p>
                  <p>
                    KiNG serves dental and medical practices, law firms, accounting firms, real
                    estate businesses, and other professional offices across the Chicago North Shore
                    and the greater Chicago area.
                  </p>
                </>
              }
            />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Why KiNG?"
            title="A simple idea, taken seriously."
            intro={
              <p>
                KiNG was created around a simple idea: small businesses deserve access to
                thoughtful, reliable technology support without the complexity of a large IT
                organization.
              </p>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Direct access", "You talk to the person doing the work, not a ticket queue."],
              ["Right-sized", "We recommend what fits your business — nothing more."],
              ["Documented", "Your network and systems are written down and handed to you."],
              ["Long-term", "We stay involved as your business and technology change."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <ConsultationButton size="lg" />
          <ButtonLink to="/services" variant="outline" size="lg">
            Explore Services
          </ButtonLink>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
