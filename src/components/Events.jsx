import { useState } from "react";
import events from "../data/events";
import useReveal from "../hooks/useReveal";
import { SatelliteIcon } from "./SpaceIcons";

export default function Events() {
  const [active, setActive] = useState(0);
  const ref = useReveal([active]);
  const day = events[active];

  return (
    <section id="events" ref={ref} className="relative py-28 px-4">
      <div className="max-w-5xl mx-auto">
        <p data-reveal className="eyebrow text-cyan mb-3">Flight Schedule</p>
        <h2 data-reveal className="font-display text-3xl md:text-5xl mb-10">
          Three days. <span className="text-gradient">Three mission phases.</span>
        </h2>

        <div data-reveal className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {events.map((d, i) => (
            <button
              key={d.day}
              onClick={() => setActive(i)}
              data-cursor="link"
              className={`eyebrow rounded-full px-5 py-2.5 whitespace-nowrap border transition-colors ${
                active === i
                  ? "bg-magenta text-void border-magenta"
                  : "border-cyan/20 text-mist hover:border-cyan/50"
              }`}
            >
              {d.day} · {d.code} · {d.date}
            </button>
          ))}
        </div>

        <div className="relative pl-6 md:pl-10">
          <div className="absolute left-[3px] md:left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-magenta via-violet to-cyan" />
          {day.items.map((item, idx) => (
            <div key={item.title + active} data-reveal className="relative mb-8 last:mb-0">
              <span className="absolute -left-7 md:-left-11 top-0 text-cyan drop-shadow-[0_0_6px_rgba(111,232,201,0.7)]">
                <SatelliteIcon className="w-5 h-5" />
              </span>
              <div className="panel-border paper-noise bg-panel/50 rounded-2xl p-5 hover:border-magenta/40 transition-colors scanline-hover">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-cyan text-sm">{item.time}</p>
                  <span className="eyebrow text-acid">{item.tag}</span>
                </div>
                <h3 className="font-display text-xl mt-2">{item.title}</h3>
                <p className="text-sm text-mist mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
