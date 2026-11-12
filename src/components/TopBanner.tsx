"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TopBanner() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }) + " IST"
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-full bg-obsidian-900/90 border-b border-gold/15 py-2 px-4 text-xs font-mono text-neutral-400 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-neutral-200 font-medium">AVAILABLE FOR NEW PROJECTS</span>
          <span className="text-neutral-600">•</span>
          <span className="text-gold font-mono">{time || "12:00 PM IST"}</span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-neutral-300">
          <span className="text-neutral-500">FEATURED:</span>
          <Link
            href="#portfolio"
            className="text-neutral-200 hover:text-gold transition-colors inline-flex items-center gap-1 font-sans"
          >
            <span>DenBooks 360 &amp; Al Hashimi Portals</span>
            <span className="text-gold">↗</span>
          </Link>
        </div>

        <div className="hidden sm:block text-gold/80 tracking-widest text-[10px] uppercase font-semibold">
          BUILD • INNOVATE • ELEVATE
        </div>
      </div>
    </aside>
  );
}
