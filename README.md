# IGNITO — Techfest Website

A space-themed techfest website for **IGNITO**, built with React + Vite + Tailwind CSS.

## Palette — deep jungle / lagoon
Recolored from a neon cyberpunk palette to a bioluminescent-lagoon direction:
dark jungle green backgrounds (`void` `#070B08`, `abyss` `#0E1F19`, `panel` `#142A20`),
verdigris/icy-aqua as the cool primary (`cyan` `#6FE8C9`), rosy brown as the warm
pop (`magenta` `#E0A395`), space indigo as the secondary (`violet` `#5B5E86`), and
moss green for CTA highlights (`acid` `#A9C25E`). All tokens live in
`tailwind.config.js`; a few canvas-drawn effects (`Cursor`, `DitherBackground`,
`AsciiBloom`) carry matching rgb literals since canvas can't read Tailwind classes.

## Space / galaxy set dressing
- `SpaceIcons.jsx` — line-art rocket, ringed planet, galaxy spiral, satellite, and comet icons used across the navbar, hero, timeline, and card corners
- `DottedPlanet.jsx` — a pure-CSS halftone/dot-matrix planet with a Saturn-style ring, no image asset
- `AsciiBloom.jsx` now supports a `variant` prop (`"bloom"` or `"planet"`) — the Mission section carries a compact ASCII planet alongside the ASCII bloom in the Signal section
- Orbit rings (dashed concentric circles) behind the hero content

## Rustic / analog texture pass
- `DitherBackground.jsx` — an animated ordered (Bayer 4x4) dither field rendered at low-res and scaled up pixelated, tinted magenta/cyan, sitting under the whole site
- `GrainOverlay.jsx` — SVG `feTurbulence` film-grain + scanlines, fixed over everything at low opacity
- `AsciiBloom.jsx` + the new **Signal** section — a procedurally drawn bloom sampled into a colored ASCII character grid, with occasional signal-glitch scrambles
- Torn-paper `clip-path` edges, per-card rotation jitter, dashed hand-drawn input borders, and rubber-stamp badges (`Special Elite` font) replace the cleaner rounded-rectangle look throughout Hero, Mission, Competitions, and Contact

## Highlights
- Custom comet-trail cursor with a targeting-reticle hover state (desktop only; falls back to the system cursor on touch/reduced-hover devices)
- Ambient starfield canvas with mouse-parallax and occasional shooting stars
- Non-generic hero: glitch/chromatic-aberration title treatment, live countdown to launch, and a floating "delegate access card" signature element
- Sections: Home, Mission Briefing, Signal (ASCII bloom), Events (day-by-day flight schedule), Competitions (arena registry cards), Contact
- Scroll-reveal animations via IntersectionObserver, `prefers-reduced-motion` respected
- Fully responsive, mobile nav, accessible focus states

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure

```
src/
  components/   Cursor, Starfield, DitherBackground, GrainOverlay, Navbar,
                Hero, Mission, Signal, AsciiBloom, Events, Competitions,
                Contact, Footer
  data/         events.js, competitions.js (dummy content — replace with real data)
  hooks/        useReveal.js (scroll-reveal helper)
  index.css     design tokens & global + rustic texture styles
tailwind.config.js  color/font/shadow tokens for the space theme
```

## Customizing
- Colors, fonts, and shadows are defined in `tailwind.config.js` (magenta/violet/cyan/acid palette).
- Replace the content in `src/data/events.js` and `src/data/competitions.js` with real fest data.
- Update the countdown target date in `src/components/Hero.jsx`.
- Tune texture intensity via the opacity values in `GrainOverlay.jsx` / `DitherBackground.jsx` if it reads too heavy or too subtle on your display.
