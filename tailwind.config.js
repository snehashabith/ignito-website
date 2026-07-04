/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // deep jungle / lagoon palette, keyed to the moodboard:
        // dark jungle green + midnight green backgrounds, verdigris/icy-aqua
        // as the cool primary, rosy brown as the warm pop, space indigo as
        // the secondary, moss green as the CTA highlight.
        void: "#070B08",
        abyss: "#0E1F19",
        panel: "#142A20",
        magenta: "#E0A395", // rosy brown pop
        cyan: "#6FE8C9", // verdigris / icy aqua
        violet: "#5B5E86", // space indigo
        acid: "#A9C25E", // moss green
        mist: "#C7D3C4", // beige-green muted text
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        rustic: ["Special Elite", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(111,232,201,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(111,232,201,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(224,163,149,0.35), 0 0 80px rgba(111,232,201,0.2)",
      },
    },
  },
  plugins: [],
};
