// A small set of hand-drawn-feeling line-art space icons used as ambient
// decoration across sections — rocket, ringed planet, galaxy spiral,
// satellite, comet. Kept as plain inline SVG (no external assets) so they
// inherit currentColor and stay lightweight.

export function RocketIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M24 3c6 5 8 14 8 21 0 4-2 8-8 12-6-4-8-8-8-12 0-7 2-16 8-21Z" />
      <circle cx="24" cy="18" r="3" />
      <path d="M16 26c-4 1-7 5-7 10 4-1 7-3 9-6" />
      <path d="M32 26c4 1 7 5 7 10-4-1-7-3-9-6" />
      <path d="M20 36c0 4 1 7 4 9 3-2 4-5 4-9" strokeDasharray="2 2" />
    </svg>
  );
}

export function PlanetRingIcon({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="24" cy="24" r="10" />
      <ellipse cx="24" cy="24" rx="20" ry="6" transform="rotate(-14 24 24)" />
      <circle cx="20" cy="21" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="27" cy="27" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GalaxySwirlIcon({ className = "w-12 h-12" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M24 24c0-7 6-12 12-10 5 1.6 6 7 2 10-3 2.3-8 2-9-2-1-3.4 1-6 4-6.4 5-.7 9 2.7 9.6 7 .6 4.7-2.6 9-7 10" />
      <circle cx="24" cy="24" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="6" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="41" cy="8" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="42" cy="38" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SatelliteIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="19" y="19" width="10" height="10" rx="1.5" />
      <path d="M8 12l8 8M40 12l-8 8M8 36l8-8M40 36l-8-8" />
      <path d="M4 8h8v8H4zM36 8h8v8h-8zM4 32h8v8H4zM36 32h8v8h-8z" />
    </svg>
  );
}

export function CometIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="34" cy="14" r="4" fill="currentColor" stroke="none" />
      <path d="M31 17 8 40M27 13l-16 4M31 21l-4 16" strokeDasharray="1 3" />
    </svg>
  );
}
