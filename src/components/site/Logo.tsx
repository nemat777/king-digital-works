import { Link } from "@tanstack/react-router";
import logoAsset from "../../assets/king-logo.png.asset.json";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5"
      aria-label="KiNG Digital Works — home"
    >
      <img
        src={logoAsset.url}
        alt="KiNG Digital Works logo"
        width={36}
        height={36}
        className={`size-9 object-contain ${tone === "light" ? "invert" : ""}`}
      />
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
          Digital Works
        </span>
      </span>
    </Link>
  );
}
