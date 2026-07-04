import useReveal from "../hooks/useReveal";
import AsciiBloom from "./AsciiBloom";
import DottedPlanet from "./DottedPlanet";

export default function Signal() {
  const ref = useReveal();
  return (
    <section id="signal" ref={ref} className="relative py-24 px-4 overflow-hidden">
      <DottedPlanet
        size={90}
        tone="acid"
        className="absolute top-4 left-2 md:left-10 opacity-50 hidden sm:block"
      />
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <p data-reveal className="eyebrow text-magenta mb-2">
          Incoming Transmission · Signal Degraded
        </p>
        <h2 data-reveal className="font-display text-2xl md:text-4xl mb-8">
          Something is <span className="text-gradient">blooming</span> in the static.
        </h2>

        <div
          data-reveal
          className="w-full overflow-x-auto panel-border paper-noise bg-abyss/60 rounded-none torn p-6 md:p-10 flicker"
        >
          <AsciiBloom className="mx-auto w-max" />
        </div>
        <p data-reveal className="mt-6 eyebrow text-mist/60 text-[0.62rem]">
          RENDERED LIVE · 74×40 CHARACTER GRID · RE-SYNC EVERY 220ms
        </p>
      </div>
    </section>
  );
}
