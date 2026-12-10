/**
 * The Kvantics K mark: a faceted, angular K built from three flat shapes —
 * a pointed flag, a bold diagonal stroke, and a winged lower arm — with no
 * background tile. A single flat color, so it reads as a monochrome mark
 * rather than a brand-colored icon; `var(--color-fg)` keeps it in step
 * with the theme (dark on light, light on dark) everywhere it's inlined.
 * Pass a fixed `color` only for contexts with no theme CSS, like a static
 * favicon.
 */
export function LogoMark({ className = "h-8 w-8", color = "var(--color-fg)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path d="M2.56 24.96 L11.52 1.28 L11.52 10.88 Q11.52 16 7.9 19.62 Z" fill={color} />
      <line x1="30.08" y1="0.64" x2="1.92" y2="31.36" stroke={color} strokeWidth="8" strokeLinecap="round" />
      <path
        d="M21.85 23.28 L12.8 18.56 L17.53 15.46 Q22.08 12.48 24.08 17.54 L25.17 20.29 Q27.52 26.24 21.85 23.28 Z"
        fill={color}
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="text-[1.0625rem] font-semibold leading-none tracking-[-0.02em] text-fg">
        Kvantics
      </span>
    </span>
  );
}
