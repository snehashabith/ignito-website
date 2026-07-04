import { useState } from "react";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <div data-reveal>
          <p className="eyebrow text-cyan mb-3">Ground Control</p>
          <h2 className="font-display text-3xl md:text-5xl mb-5">
            Send us a <span className="text-gradient">transmission.</span>
          </h2>
          <p className="text-mist text-sm md:text-base mb-8 max-w-md">
            Questions about registration, sponsorships, or media access —
            drop a line and mission control will respond within one orbit
            (24 hours).
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div>
              <p className="eyebrow text-mist">Email</p>
              <p className="text-white">contact@ignito-fest.dev</p>
            </div>
            <div>
              <p className="eyebrow text-mist">Location</p>
              <p className="text-white">Launch Dome, Innovation Campus, Sector 7</p>
            </div>
            <div>
              <p className="eyebrow text-mist">Frequencies</p>
              <div className="flex gap-4 mt-1">
                {["Instagram", "X", "Discord", "YouTube"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    data-cursor="link"
                    className="text-cyan hover:text-magenta transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form
          data-reveal
          onSubmit={onSubmit}
          className="panel-border paper-noise torn bg-panel/50 p-6 space-y-4 jitter-1 hover:rotate-0 transition-transform"
        >
          <div>
            <label className="eyebrow text-mist block mb-1.5" htmlFor="name">
              Callsign (name)
            </label>
            <input
              id="name"
              required
              className="w-full bg-void border border-dashed border-cyan/30 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magenta transition-colors"
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label className="eyebrow text-mist block mb-1.5" htmlFor="email">
              Frequency (email)
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full bg-void border border-dashed border-cyan/30 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magenta transition-colors"
              placeholder="ada@orbit.dev"
            />
          </div>
          <div>
            <label className="eyebrow text-mist block mb-1.5" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full bg-void border border-dashed border-cyan/30 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magenta transition-colors resize-none"
              placeholder="Tell mission control what you need..."
            />
          </div>
          <button
            type="submit"
            data-cursor="link"
            className="w-full eyebrow bg-magenta text-void rounded-xl px-4 py-3 hover:shadow-glow transition-shadow"
          >
            {sent ? "Transmission sent ✓" : "Send transmission"}
          </button>
        </form>
      </div>
    </section>
  );
}
