/**
 * Hero artwork. The Kvantics mark itself, held inside a set of corner
 * crop-marks rather than an illustrated scene — the brand's own letterform
 * is the content, not a stand-in for it. It fades and settles into place
 * once on load, then holds still: no orbiting particles, no glow, no node
 * network. Decorative: hidden from assistive tech.
 */

/** A small corner bracket, repeated at all four corners of the frame. */
function Corner({ x, y, rotate, d }: { x: number; y: number; rotate: number; d: string }) {
  return (
    <path
      className="hg-fade"
      style={{ ["--d" as string]: d }}
      d="M0 20 V2 Q0 0 2 0 H20"
      transform={`translate(${x} ${y}) rotate(${rotate})`}
      fill="none"
      stroke="var(--color-line-strong)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

// The brand mark's own artwork, traced from the source logo (viewBox 0 0 305 213),
// split into its three facets so each can settle into place on its own.
const MARK_FACETS = [
  {
    // the pointed flag, upper-left
    d: "M594 1908 c-296 -277 -454 -436 -469 -471 -13 -31 -15 -105 -15 -458 l0 -422 41 59 c81 115 165 211 355 404 105 107 198 206 205 220 11 20 15 103 17 397 1 204 -2 374 -6 377 -5 3 -62 -45 -128 -106z",
    tx: "-10px",
    ty: "-14px",
    d_delay: "0.05s",
  },
  {
    // the bold diagonal stroke
    d: "M1790 2007 c-19 -7 -42 -17 -52 -23 -22 -12 -679 -645 -969 -934 -129 -129 -312 -316 -405 -414 -93 -99 -189 -192 -214 -208 l-45 -29 335 3 c317 3 337 4 381 24 31 15 129 101 310 274 617 591 989 919 1354 1195 72 54 137 104 145 112 20 19 -787 19 -840 0z",
    tx: "16px",
    ty: "-16px",
    d_delay: "0.2s",
  },
  {
    // the winged lower arm
    d: "M1770 976 c-74 -21 -139 -53 -226 -112 -109 -73 -113 -79 -81 -104 13 -11 157 -151 318 -311 162 -160 314 -303 339 -318 l45 -26 395 -3 c217 -2 392 -1 390 1 -3 2 -69 58 -147 125 -172 147 -362 322 -589 543 -96 94 -190 177 -215 189 -53 28 -163 36 -229 16z",
    tx: "16px",
    ty: "10px",
    d_delay: "0.35s",
  },
];

export function HeroGraphic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" className={className} role="presentation" aria-hidden="true" focusable="false">
      <Corner x={56} y={56} rotate={0} d="0.05s" />
      <Corner x={424} y={56} rotate={90} d="0.1s" />
      <Corner x={424} y={424} rotate={180} d="0.15s" />
      <Corner x={56} y={424} rotate={270} d="0.2s" />

      <g transform="translate(90 135.25) scale(0.9836)">
        {MARK_FACETS.map((facet) => (
          <g
            key={facet.d}
            className="hg-slide"
            style={{ ["--tx" as string]: facet.tx, ["--ty" as string]: facet.ty, ["--d" as string]: facet.d_delay }}
          >
            <g transform="translate(0,213) scale(0.1,-0.1)" fill="var(--color-fg)" stroke="none">
              <path d={facet.d} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
