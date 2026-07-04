import useReveal from "../hooks/useReveal";
import DottedPlanet from "./DottedPlanet";
import AsciiBloom from "./AsciiBloom";

const STATS = [
  { label: "Delegates", value: "3,200+", desc: "Builders arriving from 60+ campuses" },
  { label: "Tracks running", value: "18", desc: "Across hacks, robotics, design and pitch" },
  { label: "Prize pool", value: "₹2.1L", desc: "Distributed across every competition" },
  { label: "Hours of build time", value: "72", desc: "From launch ceremony to closing night" },
];

export default function Mission() {
  const ref = useReveal();
  return (
    <section id="mission" ref={ref} className="relative py-28 px-4 overflow-hidden">
      <DottedPlanet
        size={130}
        tone="violet"
        className="absolute -top-6 right-2 md:right-16 opacity-50 hidden sm:block"
      />
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <p data-reveal className="eyebrow text-magenta mb-3">Mission Briefing</p>
            <h2 data-reveal className="font-display text-3xl md:text-5xl max-w-2xl leading-tight">
              Every great mission starts with{" "}
              <span className="text-gradient">a countdown, not a plan.</span>
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-mist font-body text-sm md:text-base">
              IGNITO exists for the 72 hours where an idea stops being theoretical.
              No prior track record required — bring curiosity, leave with a
              working prototype and a crew that gets it.
            </p>
          </div>
          <div data-reveal className="panel-border paper-noise torn bg-abyss/60 p-3 shrink-0 hidden md:block">
            <AsciiBloom variant="planet" cols={34} rows={20} />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              className={`panel-border paper-noise bg-panel/50 rounded-2xl p-5 hover:border-cyan/50 transition-colors ${
                ["jitter--1", "jitter-1", "jitter--2", "jitter-2"][i % 4]
              }`}
            >
              <p className="font-display text-2xl md:text-3xl text-cyan">{s.value}</p>
              <p className="eyebrow text-mist mt-2">{s.label}</p>
              <p className="text-xs text-mist/70 mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
