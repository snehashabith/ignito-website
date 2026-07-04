import { GalaxySwirlIcon } from "./SpaceIcons";

export default function Footer() {
  return (
    <footer className="relative border-t border-dashed border-cyan/15 py-8 px-4">
      <div className="flex justify-center mb-3">
        <GalaxySwirlIcon className="w-6 h-6 text-violet opacity-70" />
      </div>
      <p className="text-center font-mono text-[0.6rem] text-mist/40 mb-4 select-none">
        {"·-=~ ✦ ~=-· ·-=~ ✦ ~=-· ·-=~ ✦ ~=-· ·-=~ ✦ ~=-·"}
      </p>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-display text-sm">
          IGN<span className="text-magenta">I</span>TO · 2026
        </p>
        <p className="eyebrow text-mist/70 text-[0.65rem] text-center">
          Transmission ends here. See you at the launch window — 14 AUG 2026.
        </p>
      </div>
    </footer>
  );
}
