"use client";

export default function MarqueeTicker() {
  const items = [
    "NEXT.JS 16 & REACT 19",
    "SUB-0.4S INSTANT LCP",
    "100% LIGHTHOUSE SCORES",
    "ZERO BLOAT ARCHITECTURE",
    "100% CODE OWNERSHIP",
    "BESPOKE OBSIDIAN & GOLD",
    "DUBAI G+1 & DEWA ENTERPRISE PORTALS",
    "FULL-STACK CLOUD LEDGER & POS",
  ];

  return (
    <div className="w-full py-4 border-y border-gold/15 bg-obsidian-900/60 backdrop-blur-md overflow-hidden relative">
      <div className="flex w-max animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center mx-6 gap-4 font-mono text-xs text-neutral-400 whitespace-nowrap">
            <span className="text-gold animate-pulse">⚡</span>
            <span className="tracking-widest uppercase hover:text-gold transition-colors font-semibold">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
