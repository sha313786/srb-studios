"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Play, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, Project } from "@/data/projects";

interface PortfolioProps {
  onOpenPreview: (project: Project) => void;
}

export default function Portfolio({ onOpenPreview }: PortfolioProps) {
  const [filter, setFilter] = useState<string>("All");

  const categories = [
    "All",
    "Fintech & SaaS",
    "Engineering & Corporate",
    "Web Applications",
    "Community & Automation",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Kota Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/5 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span>02 // SELECTED WORK</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight">
              Case Studies
            </h2>
          </div>
          <p className="text-neutral-400 max-w-sm text-sm sm:text-base font-light leading-relaxed">
            Production-grade digital systems built from the ground up. Tested for real-world speed and verified client impact.
          </p>
        </div>

        {/* Category Filter Pills (Kota Minimalist Style) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-14 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-heading font-semibold whitespace-nowrap transition-all duration-300 ${
                filter === cat
                  ? "bg-gold text-obsidian-950 font-bold shadow-lg shadow-gold/15"
                  : "bg-white/[0.03] border border-white/10 text-neutral-400 hover:text-white hover:border-gold/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stacked Large Project Showcase (Kota Studio Layout) */}
        <div className="space-y-12">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                data-project-hover="true"
                className="group rounded-[32px] bg-obsidian-900/90 border border-white/10 overflow-hidden hover:border-gold/40 hover:shadow-[0_0_50px_rgba(212,175,55,0.12)] transition-all duration-500 backdrop-blur-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Large High-Impact Image Viewport */}
                  <div
                    className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] bg-black/80 overflow-hidden cursor-pointer"
                    onClick={() => onOpenPreview(project)}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-5 left-5">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-white/10 text-[11px] font-mono text-gold backdrop-blur-md">
                        {project.number} // {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="px-4 py-2 rounded-xl bg-gold text-obsidian-950 text-xs font-heading font-black tracking-wider shadow-2xl flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Interactive Demo</span>
                      </span>
                    </div>
                  </div>

                  {/* Editorial Details Column */}
                  <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-gold font-mono text-xs uppercase tracking-wider font-semibold">
                          {project.category}
                        </span>
                        <span className="text-neutral-500 text-xs font-mono">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-white group-hover:text-gold transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-neutral-300 text-xs sm:text-sm font-medium leading-relaxed mb-4">
                        {project.tagline}
                      </p>
                      <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                        {project.description}
                      </p>

                      {/* Technical Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-neutral-400 text-[11px] font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => onOpenPreview(project)}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gold text-obsidian-950 font-heading font-bold text-xs uppercase tracking-wider hover:bg-gold-soft transition-all shadow-md shadow-gold/15"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Quick Demo</span>
                      </button>

                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 py-3 px-4 rounded-xl bg-white/[0.03] border border-white/10 text-neutral-300 hover:text-white hover:border-gold/40 text-xs font-heading font-semibold transition-colors"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="w-4 h-4 text-gold" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
