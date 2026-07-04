import competitions from "../data/competitions";
import useReveal from "../hooks/useReveal";
import { CometIcon } from "./SpaceIcons";

function Barcode() {
  return (
    <div className="flex gap-[2px] items-end h-4 opacity-70">
      {Array.from({ length: 16 }).map((_, i) => (
        <span
          key={i}
          className="bg-current"
          style={{ width: 1.5, height: `${(i % 4) * 3 + 5}px` }}
        />
      ))}
    </div>
  );
}

export default function Competitions() {
  const ref = useReveal();
  return (
    <section id="competitions" ref={ref} className="relative py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <p data-reveal className="eyebrow text-acid mb-3">Arena Registry</p>
        <h2 data-reveal className="font-display text-3xl md:text-5xl mb-4">
          Pick your <span className="text-gradient">arena.</span>
        </h2>
        <p data-reveal className="max-w-xl text-mist text-sm md:text-base mb-12">
          Six competition tracks, each with its own clearance card. Read the
          advisory, check the crew size, and dock into the one that fits.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((c, i) => (
            <article
              key={c.id}
              data-reveal
              data-cursor="link"
              className={`group relative panel-border paper-noise torn bg-abyss overflow-hidden hover:-translate-y-1.5 hover:rotate-0 hover:border-magenta/50 transition-all duration-300 ${
                ["jitter--1", "jitter-1", "jitter--2"][i % 3]
              }`}
            >
              <CometIcon className="absolute top-3 right-3 w-5 h-5 text-magenta opacity-0 group-hover:opacity-70 transition-opacity" />
              <div
                className="h-2 w-full flex"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(0,0,0,0.35) 1px, transparent 1.3px)",
                  backgroundSize: "4px 4px",
                }}
              >
                {c.swatches.map((sw) => (
                  <span key={sw} className="flex-1" style={{ backgroundColor: sw }} />
                ))}
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="eyebrow text-mist">{c.category}</p>
                    <h3 className="font-display text-xl mt-1 group-hover:text-magenta transition-colors">
                      {c.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-cyan">{c.id}</p>
                </div>

                <div className="stamp mt-3 inline-block text-[0.55rem]">
                  {c.advisory}
                </div>

                <p className="text-sm text-mist mt-3 leading-relaxed">{c.desc}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="border-t border-cyan/15 pt-2">
                    <p className="font-display text-sm text-cyan">{c.prize}</p>
                    <p className="text-[0.6rem] eyebrow text-mist/70">Prize</p>
                  </div>
                  <div className="border-t border-cyan/15 pt-2">
                    <p className="font-display text-sm text-white">{c.team}</p>
                    <p className="text-[0.6rem] eyebrow text-mist/70">Crew</p>
                  </div>
                  <div className="border-t border-cyan/15 pt-2">
                    <p className="font-display text-sm text-white">{c.duration}</p>
                    <p className="text-[0.6rem] eyebrow text-mist/70">Duration</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-mist">
                  <Barcode />
                  <span className="eyebrow text-[0.65rem] group-hover:text-magenta transition-colors">
                    Enter track →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
