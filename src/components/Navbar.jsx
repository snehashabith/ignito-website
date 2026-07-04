import { useEffect, useState } from "react";
import { PlanetRingIcon } from "./SpaceIcons";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#mission", label: "Mission" },
  { href: "#events", label: "Events" },
  { href: "#competitions", label: "Competitions" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`w-full max-w-5xl flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
          scrolled
            ? "bg-void/70 backdrop-blur-md border border-cyan/20 shadow-glow"
            : "bg-transparent border border-transparent"
        }`}
      >
        <a href="#home" data-cursor="link" className="flex items-center gap-2 group">
          <PlanetRingIcon className="w-5 h-5 text-magenta group-hover:text-cyan transition-colors" />
          <span className="font-display font-700 text-lg tracking-wide">
            IGN<span className="text-magenta">I</span>TO
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 eyebrow text-mist">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="link"
                className="hover:text-cyan transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          data-cursor="link"
          className="hidden md:inline-block eyebrow border border-magenta text-magenta rounded-full px-4 py-1.5 hover:bg-magenta hover:text-void transition-colors"
        >
          Register
        </a>

        <button
          className="md:hidden text-mist"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-cursor="link"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-[2px] bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-[2px] bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-[2px] bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="absolute top-20 w-[92%] max-w-5xl bg-abyss border border-cyan/20 rounded-3xl p-6 flex flex-col gap-4 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="eyebrow text-mist hover:text-cyan"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="eyebrow border border-magenta text-magenta rounded-full px-4 py-2 text-center"
          >
            Register
          </a>
        </div>
      )}
    </header>
  );
}
