import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Services",
    links: [
      { to: "/services", label: "Managed IT" },
      { to: "/networking", label: "Business Networking" },
      { to: "/web-solutions", label: "Web Solutions" },
      { to: "/services", label: "Security & Cameras" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About KiNG" },
      { to: "/pricing", label: "Pricing" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            IT, networking, web, and security solutions for small businesses throughout the Chicago
            area and beyond.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            Chicago, Illinois
            <br />
            Founder &amp; CEO: Kian Nematollahi
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              {col.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} KiNG Technology Solutions. All rights reserved.</p>
          <p>Serving the Chicago North Shore, Greater Chicago, and Illinois.</p>
        </div>
      </div>
    </footer>
  );
}
