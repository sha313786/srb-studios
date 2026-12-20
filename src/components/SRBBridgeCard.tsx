"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/data/projects";

export default function SRBBridgeCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = projects[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const displayHost = active.externalUrl
    ? active.externalUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : active.slug;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative rounded-2xl border border-line-strong bg-elevated/70 backdrop-blur-xl overflow-hidden shadow-2xl"
    >
      {/* Subtle Electric Amber glow */}
      <div className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full signal-radial-glow" />

      {/* Original Browser-Style Live Deck Header */}
      <div className="relative z-10 px-4 py-3 border-b border-line bg-void/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-signal" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>
          <div className="ml-2 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-line text-[11px] font-mono text-muted truncate">
            <Globe className="w-3 h-3 text-signal shrink-0" />
            <span className="truncate">{displayHost}</span>
          </div>
        </div>
        <span className="font-mono text-[10px] tracking-[0.16em] text-signal uppercase shrink-0">
          Live Build
        </span>
      </div>

      {/* Main Visual Preview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={`/work/${active.slug}`}
            className="group block relative aspect-[16/10] w-full overflow-hidden bg-void"
          >
            <ProjectVisual project={active} compact />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-signal uppercase mb-1">
                  {active.typeLabel}
                </p>
                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.025em] text-paper leading-tight">
                  {active.title}
                </h3>
                <p className="text-xs text-paper/75 font-light mt-1 line-clamp-1">
                  {active.scope}
                </p>
              </div>
              <span className="w-10 h-10 rounded-full border border-line-strong bg-void/80 flex items-center justify-center text-paper group-hover:bg-signal group-hover:border-signal group-hover:text-void transition-all shrink-0">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      </AnimatePresence>

      {/* Crisp Spec Strip */}
      <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-void/60">
        <div className="px-4 py-3">
          <span className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase block mb-0.5">
            Sector
          </span>
          <span className="text-xs text-paper/90 font-medium truncate block">
            {active.sector}
          </span>
        </div>
        <div className="px-4 py-3">
          <span className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase block mb-0.5">
            Stack
          </span>
          <span className="text-xs text-paper/90 font-medium truncate block">
            {active.builtWith.slice(0, 2).join(" · ")}
          </span>
        </div>
      </div>

      {/* Interactive Project Switcher Tabs */}
      <div className="px-3 py-2.5 border-t border-line bg-elevated/90 flex items-center gap-1.5 overflow-x-auto">
        {projects.map((p, idx) => {
          const isCurrent = idx === index;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all ${
                isCurrent
                  ? "bg-signal text-void"
                  : "text-muted hover:text-paper hover:bg-white/[0.05]"
              }`}
            >
              {p.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
