"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, Project } from "@/data/projects";

interface ShowcaseStageProps {
  onOpenPreview: (project: Project) => void;
}

export default function ShowcaseStage({ onOpenPreview }: ShowcaseStageProps) {
  const featuredProjects = projects.filter((p) => p.featured);
  const [activeId, setActiveId] = useState(featuredProjects[0].id);

  const activeProject = featuredProjects.find((p) => p.id === activeId) || featuredProjects[0];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Showcase Frame with Gold Ambient Glow */}
        <div className="rounded-3xl border border-gold/30 bg-obsidian-900/90 shadow-[0_0_50px_rgba(212,175,55,0.12)] overflow-hidden backdrop-blur-xl">
          {/* Top Window Bar */}
          <div className="px-5 py-3.5 border-b border-gold/20 bg-black/50 flex flex-wrap items-center justify-between gap-3">
            {/* Window Controls & Status */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block shadow-sm" />
              <div className="ml-3 hidden sm:flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>LIVE PRODUCTION STAGE</span>
              </div>
            </div>

            {/* Project Switcher Tabs */}
            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
              {featuredProjects.map((p) => {
                const isActive = p.id === activeId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-heading font-semibold whitespace-nowrap transition-all duration-300 ${
                      isActive
                        ? "text-obsidian-950 font-bold"
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabBadge"
                        className="absolute inset-0 bg-gradient-to-r from-gold via-gold-soft to-gold rounded-lg shadow-md"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{p.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Screen Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
            {/* Project Image & Visual Anchor */}
            <div
              className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[480px] bg-black/90 overflow-hidden group cursor-pointer"
              data-project-hover="true"
              onClick={() => onOpenPreview(activeProject)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    className="object-cover object-top opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/25 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 z-20">
                <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-gold/40 text-gold text-xs font-mono backdrop-blur-md shadow-lg">
                  {activeProject.number} // {activeProject.category}
                </span>
              </div>

              <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-3.5 py-1.5 rounded-full bg-gold text-obsidian-950 text-xs font-heading font-black tracking-wider shadow-2xl flex items-center gap-1.5">
                  <Play className="w-3 h-3 fill-current" />
                  <span>CLICK FOR LIVE DEMO</span>
                </span>
              </div>
            </div>

            {/* Project Details & Action */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-obsidian-900/70 border-t lg:border-t-0 lg:border-l border-gold/15">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <span className="text-gold font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
                    Featured Architecture
                  </span>
                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="text-neutral-300 text-sm font-medium leading-relaxed mb-4">
                    {activeProject.tagline}
                  </p>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {activeProject.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/10 mb-6">
                    {activeProject.metrics.map((m, idx) => (
                      <div key={idx} className="text-left">
                        <div className="text-gold font-heading font-bold text-sm sm:text-base">
                          {m.value}
                        </div>
                        <div className="text-neutral-500 text-[10px] sm:text-xs font-mono uppercase">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-neutral-300 text-[11px] font-mono hover:border-gold/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenPreview(activeProject)}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold via-gold-soft to-gold text-obsidian-950 font-heading font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg shadow-gold/20 hover:scale-[1.02] transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Test In-Page Demo</span>
                </button>

                {activeProject.externalUrl && (
                  <a
                    href={activeProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 text-neutral-200 font-heading font-semibold text-xs hover:bg-white/10 hover:border-gold/40 hover:scale-[1.02] transition-all"
                  >
                    <span>Visit Live</span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
