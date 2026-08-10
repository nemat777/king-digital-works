/** Abstract network topology visual — no stock photography, pure SVG. */
export function NetworkVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <div className="rounded-2xl border border-navy-foreground/15 bg-navy-foreground/[0.04] p-6 backdrop-blur-sm">
        <svg viewBox="0 0 400 320" className="h-auto w-full" role="presentation">
          <defs>
            <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.45" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g className="text-accent" stroke="url(#edge)" strokeWidth="1.5" fill="none">
            <path d="M200 48 L92 140 M200 48 L308 140 M92 140 L60 246 M92 140 L160 246 M308 140 L248 246 M308 140 L344 246 M92 140 L308 140" />
          </g>
          <g className="text-accent">
            {[
              [200, 48],
              [92, 140],
              [308, 140],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="currentColor" opacity="0.9" />
            ))}
            {[
              [60, 246],
              [160, 246],
              [248, 246],
              [344, 246],
            ].map(([x, y]) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="6"
                fill="currentColor"
                opacity="0.55"
              />
            ))}
          </g>
          <g className="text-accent" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="200" cy="48" r="18" opacity="0.35">
              <animate
                attributeName="r"
                values="18;26;18"
                dur="4s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.35;0;0.35"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        </svg>
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-navy-foreground/15 pt-5 text-center">
          {[
            ["Firewall", "Configured"],
            ["Wi-Fi", "Designed"],
            ["Devices", "Managed"],
          ].map(([label, state]) => (
            <div key={label}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-foreground/45">
                {label}
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-foreground/85">{state}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
