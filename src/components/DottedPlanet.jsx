// A halftone/dot-matrix planet built entirely from CSS radial-gradient
// tiling plus a rotated ring — no image asset, matches the "dotted" texture
// direction and the space theme at once. Sits absolutely inside a
// position:relative parent.
export default function DottedPlanet({
  size = 140,
  className = "",
  tone = "cyan",
}) {
  const colors = {
    cyan: "111,232,201",
    magenta: "224,163,149",
    violet: "91,94,134",
    acid: "169,194,94",
  };
  const rgb = colors[tone] || colors.cyan;

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div
        className="rounded-full w-full h-full relative"
        style={{
          backgroundImage: `radial-gradient(rgba(${rgb},0.9) 1.2px, transparent 1.4px)`,
          backgroundSize: "6px 6px",
          backgroundColor: "rgba(0,0,0,0.35)",
          boxShadow: `inset -${size * 0.18}px -${size * 0.12}px ${size * 0.3}px rgba(0,0,0,0.75), 0 0 ${size * 0.25}px rgba(${rgb},0.15)`,
        }}
      />
      <div
        className="absolute rounded-full border"
        style={{
          width: size * 1.7,
          height: size * 0.4,
          left: -size * 0.35,
          top: size * 0.32,
          borderColor: `rgba(${rgb},0.35)`,
          transform: "rotate(-10deg)",
        }}
      />
    </div>
  );
}
