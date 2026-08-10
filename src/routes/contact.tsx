import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Mail, MapPin, User } from "lucide-react";
import { PageHero, Section } from "../components/site/Section";
import { buttonClasses } from "../components/site/CTAButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KiNG Technology Solutions | Schedule a Consultation" },
      {
        name: "description",
        content:
          "Schedule a consultation with KiNG Technology Solutions for managed IT support, business networking, websites, or security in the Chicago area.",
      },
      { property: "og:title", content: "Contact KiNG Technology Solutions" },
      {
        property: "og:description",
        content:
          "Tell us about your business and technology, and we'll follow up with clear next steps.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const HELP_OPTIONS = [
  "Managed IT",
  "Network/Wi-Fi",
  "Website",
  "Security/Cameras",
  "Computer/Technology Issue",
  "General Consultation",
];

const EMPLOYEE_OPTIONS = ["1–4", "5–10", "11–25", "26–50", "50+"];

type Fields = {
  firstName: string;
  lastName: string;
  businessName: string;
  email: string;
  phone: string;
  employees: string;
  topic: string;
  message: string;
};

const initial: Fields = {
  firstName: "",
  lastName: "",
  businessName: "",
  email: "",
  phone: "",
  employees: "",
  topic: "",
  message: "",
};

const inputClass =
  "h-11 w-full rounded-md border border-input bg-card px-3.5 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:ring-2 focus:ring-accent/20";

const labelClass = "block text-sm font-medium text-foreground";

function ContactPage() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof Fields) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (v: Fields) => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!v.firstName.trim()) next.firstName = "First name is required.";
    if (!v.lastName.trim()) next.lastName = "Last name is required.";
    if (!v.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
      next.email = "Enter a valid email address.";
    if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 10)
      next.phone = "Enter a valid phone number.";
    if (!v.topic) next.topic = "Please choose what you need help with.";
    if (v.message.trim().length < 10) next.message = "Please add a few details (10+ characters).";
    return next;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please review the highlighted fields.");
      return;
    }
    setSubmitting(true);
    // Scheduling hook: swap this for a Calendly redirect or a server function later.
    window.setTimeout(() => {
      setSubmitting(false);
      setValues(initial);
      toast.success("Request sent. We'll follow up shortly.");
    }, 500);
  };

  const Error = ({ name }: { name: keyof Fields }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const aria = (name: keyof Fields) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Schedule a consultation."
        subtitle="Tell us about your business and what's not working. We'll respond with clear next steps — no pressure, no jargon."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-7 shadow-card md:p-9">
            <h2 className="text-xl font-semibold text-foreground">Consultation request</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fields marked with * are required.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="firstName">
                  First Name *
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  className={`mt-2 ${inputClass}`}
                  value={values.firstName}
                  onChange={(e) => set("firstName")(e.target.value)}
                  {...aria("firstName")}
                />
                <Error name="firstName" />
              </div>
              <div>
                <label className={labelClass} htmlFor="lastName">
                  Last Name *
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  className={`mt-2 ${inputClass}`}
                  value={values.lastName}
                  onChange={(e) => set("lastName")(e.target.value)}
                  {...aria("lastName")}
                />
                <Error name="lastName" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="businessName">
                  Business Name
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  autoComplete="organization"
                  className={`mt-2 ${inputClass}`}
                  value={values.businessName}
                  onChange={(e) => set("businessName")(e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="email">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className={`mt-2 ${inputClass}`}
                  value={values.email}
                  onChange={(e) => set("email")(e.target.value)}
                  {...aria("email")}
                />
                <Error name="email" />
              </div>
              <div>
                <label className={labelClass} htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  className={`mt-2 ${inputClass}`}
                  value={values.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  {...aria("phone")}
                />
                <Error name="phone" />
              </div>
              <div>
                <label className={labelClass} htmlFor="employees">
                  Number of Employees
                </label>
                <select
                  id="employees"
                  name="employees"
                  className={`mt-2 ${inputClass}`}
                  value={values.employees}
                  onChange={(e) => set("employees")(e.target.value)}
                >
                  <option value="">Select a range</option>
                  {EMPLOYEE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="topic">
                  What do you need help with? *
                </label>
                <select
                  id="topic"
                  name="topic"
                  className={`mt-2 ${inputClass}`}
                  value={values.topic}
                  onChange={(e) => set("topic")(e.target.value)}
                  {...aria("topic")}
                >
                  <option value="">Select an option</option>
                  {HELP_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <Error name="topic" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="message">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What can we help with? Tell us about your office, current setup, and any issues you're seeing."
                  className={`mt-2 w-full rounded-md border border-input bg-card p-3.5 text-[15px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:ring-2 focus:ring-accent/20`}
                  value={values.message}
                  onChange={(e) => set("message")(e.target.value)}
                  {...aria("message")}
                />
                <Error name="message" />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`mt-8 w-full sm:w-auto ${buttonClasses("accent", "lg")}`}
            >
              {submitting ? "Sending…" : "Send Request"}
            </button>
          </form>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-border bg-surface p-7">
              <h2 className="text-lg font-semibold text-foreground">KiNG Technology Solutions</h2>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <User className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-foreground">Kian Nematollahi</span>
                    Founder &amp; CEO
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>Chicago, Illinois</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>Use the form and we'll reply directly.</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-navy p-7 text-navy-foreground">
              <h2 className="text-base font-semibold text-navy-foreground">
                Serving the Chicago area
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-foreground/65">
                Chicago North Shore, the North Shore suburbs, greater Chicago, and Illinois — with
                remote support available beyond.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
