import { useEffect, useState } from "react";
import { RocketIcon, GalaxySwirlIcon } from "./SpaceIcons";
import DottedPlanet from "./DottedPlanet";

function useCountdown(target) {
  const [left, setLeft] = useState({ d: "00", h: "00", m: "00", s: "00" });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(target.getTime() - Date.now(), 0);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      setLeft({ d: pad(d), h: pad(h), m: pad(m), s: pad(s) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export default function Hero() {
  const countdown = useCountdown(new Date("2026-08-14T09:00:00"));

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden"
    >
      {/* nebula glow blobs */}
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-violet/25 blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[30rem] h-[30rem] rounded-full bg-magenta/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[26rem] h-[26rem] rounded-full bg-cyan/10 blur-[110px] pointer-events-none" />

      {/* space / galaxy set dressing */}
      <DottedPlanet
        size={110}
        tone="magenta"
        className="absolute top-24 left-4 md:left-10 opacity-60 hidden sm:block"
      />
      <GalaxySwirlIcon className="absolute bottom-24 right-6 md:right-16 w-16 h-16 text-violet opacity-50 animate-float-slow" />
      <RocketIcon className="absolute top-36 right-8 md:right-24 w-10 h-10 text-cyan opacity-70 rotate-[35deg]" />
      <svg
        className="absolute left-1/2 top-[26rem] -translate-x-1/2 opacity-30 pointer-events-none hidden md:block"
        width="520"
        height="520"
        viewBox="0 0 520 520"
      >
        <circle cx="260" cy="260" r="230" fill="none" stroke="currentColor" className="text-cyan" strokeDasharray="2 6" />
        <circle cx="260" cy="260" r="180" fill="none" stroke="currentColor" className="text-magenta" strokeDasharray="1 5" />
      </svg>

      <p className="eyebrow text-cyan mb-5 relative z-10">
        TRANSMISSION // NATIONAL TECHFEST · 14–16 AUG 2026
      </p>

      <h1 className="relative z-10 font-display font-900 text-center leading-[0.9] select-none">
        <span className="relative block text-[16vw] md:text-[9rem] tracking-tight">
          <span
            aria-hidden
            className="absolute inset-0 text-magenta opacity-70 translate-x-[3px] -translate-y-[2px] blur-[0.5px] nabla-ignito"
          >
            IGNITO
          </span>
          <span
            aria-hidden
            className="absolute inset-0 text-cyan opacity-70 -translate-x-[3px] translate-y-[2px] blur-[0.5px] nabla-ignito"
          >
            IGNITO
          </span>
          <span className="relative text-white nabla-ignito">IGNITO</span>
        </span>
      </h1>

      <p className="relative z-10 mt-4 max-w-xl text-center text-mist font-body text-sm md:text-base">
        A three-day launch window for builders, hackers, and makers.
        Escape orbit, run every experiment, and bring back something
        that didn't exist before you got here.
      </p>

      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#contact"
          data-cursor="link"
          className="eyebrow bg-magenta text-void rounded-full px-6 py-3 hover:shadow-glow transition-shadow inline-flex items-center gap-2"
        >
          <RocketIcon className="w-4 h-4" />
          Get Boarding Pass
        </a>
        <a
          href="#events"
          data-cursor="link"
          className="eyebrow border border-cyan/40 text-cyan rounded-full px-6 py-3 hover:bg-cyan/10 transition-colors"
        >
          View Schedule
        </a>
      </div>

      {/* countdown strip */}
      <div className="relative z-10 mt-10 flex gap-3 md:gap-5 font-mono">
        {[
          ["D", countdown.d],
          ["H", countdown.h],
          ["M", countdown.m],
          ["S", countdown.s],
        ].map(([label, val]) => (
          <div
            key={label}
            className="flex flex-col items-center paper-noise bg-panel/70 border border-cyan/15 rounded-xl px-3 md:px-5 py-2 min-w-[3.5rem]"
          >
            <span className="text-xl md:text-2xl text-cyan">{val}</span>
            <span className="text-[0.6rem] text-mist tracking-widest">{label}</span>
          </div>
        ))}
      </div>

      {/* signature: floating access card */}
      <div className="relative z-10 mt-16 w-full max-w-sm animate-float-slow jitter--1">
        <div className="scanline-hover paper-noise panel-border torn bg-gradient-to-br from-panel via-abyss to-panel p-6 shadow-glow relative">
          <span className="stamp absolute -top-4 -right-3 text-[0.55rem] z-20">
            Cleared ✓
          </span>
          <div className="flex justify-between items-start">
            <div>
              <p className="eyebrow text-acid">ACCESS · ALL ORBITS</p>
              <p className="font-display text-lg mt-1">DELEGATE PASS</p>
            </div>
            <div className="text-right">
              <p className="eyebrow text-mist">ID</p>
              <p className="font-mono text-cyan text-sm">IGN-2026-XA07</p>
            </div>
          </div>

          <div className="mt-4 flex gap-1.5">
            <span className="w-4 h-4 rounded-full bg-magenta" />
            <span className="w-4 h-4 rounded-full bg-violet" />
            <span className="w-4 h-4 rounded-full bg-cyan" />
            <span className="w-4 h-4 rounded-full bg-acid" />
          </div>

          <p className="mt-4 text-xs text-mist leading-relaxed">
            Grants entry to all keynotes, workshops, competition arenas
            and the Aurora closing night. Non-transferable outside this
            solar cycle.
          </p>

          <div className="mt-5 flex items-end justify-between">
            <p className="eyebrow text-mist">VALID 14–16 AUG · EARTH</p>
            <div className="flex gap-[2px] items-end h-6">
              {Array.from({ length: 22 }).map((_, i) => (
                <span
                  key={i}
                  className="bg-white/70"
                  style={{ width: 2, height: `${(i % 5) * 4 + 6}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
