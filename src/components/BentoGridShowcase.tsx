"use client";

import Image from "next/image";
import { ArrowUpRight, Play, Zap, Shield, Cpu, Terminal, CheckCircle2, Star, Quote, Award } from "lucide-react";
import BentoCard from "./BentoCard";
import Card3DTilt from "./Card3DTilt";
import TextScramble from "./TextScramble";
import { projects, Project } from "@/data/projects";

interface BentoGridShowcaseProps {
  onOpenPreview: (project: Project) => void;
}

export default function BentoGridShowcase({ onOpenPreview }: BentoGridShowcaseProps) {
  const alhashimi = projects.find((p) => p.id === "alhashimi")!;
  const kachoras = projects.find((p) => p.id === "kachoras")!;
  const denbooks = projects.find((p) => p.id === "denbooks")!;
  const nexus = projects.find((p) => p.id === "nexus")!;
  const digitalden = projects.find((p) => p.id === "digitalden")!;

  return (
    <section id="work" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-3">
              <Award className="w-3.5 h-3.5" />
              <TextScramble text="FLAGSHIP_SYSTEMS // PRODUCTION_SHOWCASE" />
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Production Architectures &amp; <span className="text-gradient-gold">Client Results.</span>
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm font-light leading-relaxed">
            Real systems built for Dubai government contractors, financial ERP suites, and enterprise automation hubs. Engineered with sub-0.4s response times and 100/100 Core Web Vitals.
          </p>
        </div>

        {/* The Bento Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* TILE 1: Al Hashimi LLC Dubai (Spans 2 columns on lg) */}
          <Card3DTilt className="lg:col-span-2" intensity={6}>
            <BentoCard className="w-full h-full min-h-[460px]" glowColor="rgba(56, 189, 248, 0.3)">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] font-mono text-sky-400 uppercase tracking-wider font-semibold">
                      DUBAI INFRASTRUCTURE // DEWA 1ST PLACE
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 font-mono text-xs font-bold">
                      EST. 1988
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold font-mono text-xs font-semibold">
                      0.38s LCP
                    </span>
                  </div>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white group-hover:text-sky-300 transition-colors mb-2">
                  {alhashimi.title} — Corporate Engineering Portal
                </h3>
                <p className="text-neutral-300 text-sm max-w-2xl mb-4 font-light">
                  {alhashimi.description}
                </p>

                {/* Executive Quote Snippet */}
                <div className="p-3.5 rounded-xl bg-black/60 border border-sky-400/20 mb-6 text-xs text-neutral-300 italic flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span>&ldquo;{alhashimi.executiveQuote?.quote}&rdquo;</span>
                    <span className="block mt-1 font-mono text-[10px] text-sky-400 not-italic font-bold">
                      — {alhashimi.executiveQuote?.author} ({alhashimi.executiveQuote?.role})
                    </span>
                  </div>
                </div>
              </div>

              {/* Simulated Live Viewport */}
              <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden bg-black/90 border border-white/10 mb-4 group-hover:border-sky-400/50 transition-colors">
                <Image
                  src={alhashimi.image}
                  alt="Al Hashimi LLC"
                  fill
                  className="object-cover object-top opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3.5 py-1.5 rounded-xl bg-black/85 border border-white/10 text-white text-xs font-mono backdrop-blur-md">
                    DEWA Substation Calculator • 80+ Directory
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPreview(alhashimi)}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-400 text-obsidian-950 font-heading font-extrabold text-xs flex items-center gap-1.5 shadow-lg hover:scale-105 transition-transform"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Live Demo</span>
                    </button>
                    <a
                      href={alhashimi.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Open Official Site"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Live Metric Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                {alhashimi.metrics.map((m, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <div className="text-sky-300 font-bold text-sm">{m.value}</div>
                    <div className="text-[10px] text-neutral-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </BentoCard>
          </Card3DTilt>

          {/* TILE 2: kachoras.com Dubai (1 column) */}
          <Card3DTilt intensity={8}>
            <BentoCard className="w-full h-full min-h-[460px]" glowColor="rgba(212, 175, 55, 0.3)">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-gold uppercase tracking-wider font-semibold">
                    DUBAI MUNICIPALITY G+1
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-gold/15 text-gold font-mono text-[10px] font-bold">
                    #578964
                  </span>
                </div>

                <h3 className="font-heading font-black text-xl text-white group-hover:text-gold transition-colors mb-2">
                  {kachoras.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm line-clamp-3 mb-4">
                  {kachoras.description}
                </p>

                {/* Quote snippet */}
                <div className="p-3 rounded-xl bg-black/60 border border-gold/20 mb-4 text-xs text-neutral-300 italic">
                  &ldquo;{kachoras.executiveQuote?.quote}&rdquo;
                  <span className="block mt-1 font-mono text-[10px] text-gold not-italic font-bold">
                    — {kachoras.executiveQuote?.author}
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl overflow-hidden bg-black/90 border border-white/10 mb-4 group-hover:border-gold/50 transition-colors">
                <Image
                  src={kachoras.image}
                  alt="kachoras.com"
                  fill
                  className="object-cover object-top opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPreview(kachoras)}
                    className="px-3 py-1.5 rounded-xl bg-gold text-obsidian-950 font-heading font-extrabold text-xs flex items-center gap-1.5 hover:scale-105 transition-transform"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Demo</span>
                  </button>
                  <a
                    href={kachoras.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-xs font-mono text-neutral-400 border-t border-white/5 pt-3 flex justify-between">
                <span>Civil &amp; MEP Engineering</span>
                <span className="text-gold font-bold">18+ Years Legacy</span>
              </div>
            </BentoCard>
          </Card3DTilt>

          {/* TILE 3: DenBooks 360 ERP (Spans 2 columns on lg) */}
          <Card3DTilt className="lg:col-span-2" intensity={6}>
            <BentoCard className="w-full h-full min-h-[460px]" glowColor="rgba(52, 211, 153, 0.3)">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                      FINANCIAL ERP &amp; POS // MULTI-TENANT
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
                      50K+ TXNS
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold font-mono text-xs font-semibold">
                      99.99% UPTIME
                    </span>
                  </div>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white group-hover:text-emerald-300 transition-colors mb-2">
                  {denbooks.title} — Cloud ERP Operating Suite
                </h3>
                <p className="text-neutral-300 text-sm max-w-2xl mb-4 font-light">
                  {denbooks.description}
                </p>

                {/* Executive Quote */}
                <div className="p-3.5 rounded-xl bg-black/60 border border-emerald-400/20 mb-6 text-xs text-neutral-300 italic flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span>&ldquo;{denbooks.executiveQuote?.quote}&rdquo;</span>
                    <span className="block mt-1 font-mono text-[10px] text-emerald-400 not-italic font-bold">
                      — {denbooks.executiveQuote?.author} ({denbooks.executiveQuote?.role})
                    </span>
                  </div>
                </div>
              </div>

              {/* Simulated Live Viewport */}
              <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden bg-black/90 border border-white/10 mb-4 group-hover:border-emerald-400/50 transition-colors">
                <Image
                  src={denbooks.image}
                  alt="DenBooks 360"
                  fill
                  className="object-cover object-top opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3.5 py-1.5 rounded-xl bg-black/85 border border-white/10 text-white text-xs font-mono backdrop-blur-md">
                    Thermal POS • WhatsApp API Khata Reminders
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPreview(denbooks)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-400 text-obsidian-950 font-heading font-extrabold text-xs flex items-center gap-1.5 shadow-lg hover:scale-105 transition-transform"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Live Demo</span>
                    </button>
                    <a
                      href={denbooks.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Open Official Site"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Metric Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                {denbooks.metrics.map((m, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <div className="text-emerald-300 font-bold text-sm">{m.value}</div>
                    <div className="text-[10px] text-neutral-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </BentoCard>
          </Card3DTilt>

          {/* TILE 4: SRB NEXUS (1 column) */}
          <Card3DTilt intensity={8}>
            <BentoCard className="w-full h-full min-h-[460px]" glowColor="rgba(129, 140, 248, 0.3)">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                    COMMUNITY &amp; AUTOMATION
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 font-mono text-[10px] font-bold">
                    FASTIFY + POSTGRES
                  </span>
                </div>

                <h3 className="font-heading font-black text-xl text-white group-hover:text-indigo-300 transition-colors mb-2">
                  {nexus.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm line-clamp-3 mb-4">
                  {nexus.description}
                </p>

                <div className="p-3 rounded-xl bg-black/60 border border-indigo-400/20 mb-4 text-xs text-neutral-300 italic">
                  &ldquo;{nexus.executiveQuote?.quote}&rdquo;
                  <span className="block mt-1 font-mono text-[10px] text-indigo-300 not-italic font-bold">
                    — {nexus.executiveQuote?.author}
                  </span>
                </div>
              </div>

              <div className="relative h-48 rounded-2xl overflow-hidden bg-black/90 border border-white/10 mb-4 group-hover:border-indigo-400/50 transition-colors">
                <Image
                  src={nexus.image}
                  alt="SRB NEXUS"
                  fill
                  className="object-cover object-top opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPreview(nexus)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-500 text-white font-heading font-extrabold text-xs flex items-center gap-1.5 hover:scale-105 transition-transform"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Demo</span>
                  </button>
                  <a
                    href={nexus.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="text-xs font-mono text-neutral-400 border-t border-white/5 pt-3 flex justify-between">
                <span>37 Slash Commands</span>
                <span className="text-indigo-300 font-bold">&lt; 25ms Latency</span>
              </div>
            </BentoCard>
          </Card3DTilt>

        </div>
      </div>
    </section>
  );
}
