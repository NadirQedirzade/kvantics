/**
 * The Kvantics K mark: the brand's own artwork, traced to a vector path (not
 * a redraw), so it's pixel-exact to the source. No background tile — a
 * single flat color, so it reads as a monochrome mark; `var(--color-fg)`
 * keeps it in step with the theme (dark on light, light on dark) everywhere
 * it's inlined. Pass a fixed `color` only for contexts with no theme CSS,
 * like a static favicon.
 */
export function LogoMark({ className = "h-8 w-8", color = "var(--color-fg)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 305 213" className={className} aria-hidden="true" focusable="false">
      <g transform="translate(0,213) scale(0.1,-0.1)" fill={color} stroke="none">
        <path d="M594 1908 c-296 -277 -454 -436 -469 -471 -13 -31 -15 -105 -15 -458 l0 -422 41 59 c81 115 165 211 355 404 105 107 198 206 205 220 11 20 15 103 17 397 1 204 -2 374 -6 377 -5 3 -62 -45 -128 -106z" />
        <path d="M1790 2007 c-19 -7 -42 -17 -52 -23 -22 -12 -679 -645 -969 -934 -129 -129 -312 -316 -405 -414 -93 -99 -189 -192 -214 -208 l-45 -29 335 3 c317 3 337 4 381 24 31 15 129 101 310 274 617 591 989 919 1354 1195 72 54 137 104 145 112 20 19 -787 19 -840 0z" />
        <path d="M1770 976 c-74 -21 -139 -53 -226 -112 -109 -73 -113 -79 -81 -104 13 -11 157 -151 318 -311 162 -160 314 -303 339 -318 l45 -26 395 -3 c217 -2 392 -1 390 1 -3 2 -69 58 -147 125 -172 147 -362 322 -589 543 -96 94 -190 177 -215 189 -53 28 -163 36 -229 16z" />
      </g>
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
