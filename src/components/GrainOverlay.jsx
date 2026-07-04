// A fixed, full-viewport analog film-grain layer using an SVG turbulence
// filter. Cheap, static-cost, and gives the whole site a slightly worn,
// transmitted-signal texture instead of a flat clean surface.
export default function GrainOverlay() {
  return (
    <div
      className="fixed inset-0 z-[2] pointer-events-none mix-blend-overlay opacity-[0.16] grain-anim"
      aria-hidden
    >
      <svg width="100%" height="100%">
        <filter id="ignito-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ignito-grain)" />
      </svg>
      <div className="absolute inset-0 scanlines opacity-40" />
    </div>
  );
}
