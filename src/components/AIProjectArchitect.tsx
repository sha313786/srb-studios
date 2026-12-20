"use client";

import { useState } from "react";
import {
  Sparkles,
  Cpu,
  Layers,
  Zap,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Share2,
  Send,
  RefreshCw,
  Gauge,
  Sliders,
  Flame,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { BlueprintResponse } from "@/app/api/gemini/architect/route";

interface AIProjectArchitectProps {
  onOpenContact?: (customMessage?: string, service?: string) => void;
}

const PRESET_PROMPTS = [
  {
    label: "🏢 DEWA Corporate Platform",
    prompt: "A high-authority corporate portal for an engineering and utility firm in Dubai with DEWA electrical calculations, project portfolio directory, and tender inquiries.",
  },
  {
    label: "⚡ FinTech Analytics App",
    prompt: "A high-frequency web application and client portal with real-time portfolio charts, role-based authentication, automated PDF reporting, and sub-0.4s LCP.",
  },
  {
    label: "🛍️ Luxury E-Commerce Engine",
    prompt: "An ultra-fast luxury brand storefront with 0.38s LCP, WhatsApp order automation, Razorpay and Stripe checkout, and immersive product storytelling.",
  },
  {
    label: "🤖 AI Workflow Automation SaaS",
    prompt: "A multi-tenant SaaS dashboard with automated AI lead qualification, WhatsApp notifications, team workspace roles, and PostgreSQL audit logging.",
  },
];

export default function AIProjectArchitect({ onOpenContact }: AIProjectArchitectProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [blueprint, setBlueprint] = useState<BlueprintResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (customInput?: string) => {
    const textToSubmit = customInput || prompt;
    if (!textToSubmit.trim()) {
      setError("Please describe your project or select an enterprise preset.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/gemini/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: textToSubmit }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data: BlueprintResponse = await res.json();
      setBlueprint(data);
    } catch (err: any) {
      setError(err?.message || "Failed to generate architecture blueprint. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySpec = () => {
    if (!blueprint) return;
    const spec = `=== ${blueprint.projectTitle.toUpperCase()} ===
Tagline: ${blueprint.tagline}
Recommended Tier: ${blueprint.recommendedTier} (${blueprint.recommendedInvestment.inr} / ${blueprint.recommendedInvestment.usd} - ${blueprint.recommendedInvestment.timeline})

EXECUTIVE SUMMARY:
${blueprint.executiveSummary}

SYSTEM ARCHITECTURE:
- Frontend: ${blueprint.systemArchitecture.frontend.join(", ")}
- Backend: ${blueprint.systemArchitecture.backend.join(", ")}
- Database: ${blueprint.systemArchitecture.database.join(", ")}
- Edge CDN: ${blueprint.systemArchitecture.edgeAndCdn.join(", ")}

PERFORMANCE TARGETS:
- Target LCP: ${blueprint.performanceBenchmarks.targetLCP}
- Lighthouse: ${blueprint.performanceBenchmarks.lighthouseScore}
- Lead Velocity: ${blueprint.performanceBenchmarks.expectedConversionUplift}

SPRINT ROADMAP:
${blueprint.sprintMilestones.map((m) => `[${m.phase} - ${m.duration}]: ${m.title} (${m.focus})`).join("\n")}

Architected via SRB Studio AI Engine.`;

    navigator.clipboard.writeText(spec);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppDispatch = () => {
    if (!blueprint) return;
    const text = encodeURIComponent(
      `Hello SRB Studio!\n\nI just generated an AI Architectural Blueprint on your website:\n*Project:* ${blueprint.projectTitle}\n*Tier:* ${blueprint.recommendedTier} (${blueprint.recommendedInvestment.inr} / ${blueprint.recommendedInvestment.usd})\n*Timeline:* ${blueprint.recommendedInvestment.timeline}\n*Target LCP:* ${blueprint.performanceBenchmarks.targetLCP}\n\n*Summary:* ${blueprint.executiveSummary}\n\nI would like to discuss kicking off this production sprint.`
    );
    window.open(`https://wa.me/917559084152?text=${text}`, "_blank");
  };

  const handleBookSprint = () => {
    if (!blueprint) return;
    const message = `Hi SRB Studio, I architected this project using your Gemini AI Engine:
Project: ${blueprint.projectTitle}
Tier: ${blueprint.recommendedTier} (${blueprint.recommendedInvestment.inr} / ${blueprint.recommendedInvestment.usd})
Timeline: ${blueprint.recommendedInvestment.timeline}
Target LCP: ${blueprint.performanceBenchmarks.targetLCP}

Summary: ${blueprint.executiveSummary}
Recommended Add-ons: ${blueprint.recommendedAddons.join(", ")}`;

    if (onOpenContact) {
      onOpenContact(message, blueprint.recommendedTier);
    }
  };

  return (
    <section id="ai-architect" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5 bg-obsidian-950/80">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
            <span>GEMINI 4 API // NEURAL SYSTEMS ARCHITECT</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            Instant AI Architecture &amp; <span className="text-gradient-gold">Sprint Scope.</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            Enter your project vision or paste a client brief. Powered by Google’s latest <strong>Gemini 4</strong> model via the Interactions API, our neural architect synthesizes your Next.js 16 stack, calculates sprint milestones, and benchmarks your sub-0.4s speed advantage.
          </p>
        </div>

        {/* Input Card */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-obsidian-900/90 border border-gold/25 shadow-[0_0_50px_rgba(212,175,55,0.08)] backdrop-blur-xl mb-12">
          {/* Preset Prompts Chips */}
          <div className="mb-4">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block mb-2">
              ⚡ Quick Enterprise Presets:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPrompt(item.prompt);
                    handleGenerate(item.prompt);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-gold/15 border border-white/10 hover:border-gold/40 text-neutral-300 hover:text-white text-xs font-mono transition-all text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <div className="relative mb-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your vision (e.g., An enterprise client portal with Next.js 16, WhatsApp order alerts, role-based auth, and 0.38s load time)..."
              rows={3}
              className="w-full p-4 rounded-2xl bg-black/70 border border-white/15 focus:border-gold focus:outline-none text-white text-sm placeholder:text-neutral-500 font-sans transition-all resize-none"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
              {error}
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <Cpu className="w-4 h-4 text-gold" />
              <span>Engine: <span className="text-white font-semibold">Gemini 4 Hydrogen</span> (Interactions API)</span>
            </div>

            <button
              type="button"
              onClick={() => handleGenerate()}
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold via-amber-400 to-gold text-black font-heading font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  <span>Synthesizing Architecture...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Architect My Project</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Blueprint Display */}
        <AnimatePresence>
          {blueprint && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl mx-auto rounded-3xl bg-obsidian-900 border border-gold/40 shadow-[0_0_60px_rgba(212,175,55,0.15)] overflow-hidden"
            >
              {/* Blueprint Header */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-obsidian-950 via-obsidian-900 to-obsidian-950 border-b border-gold/20">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold text-xs font-mono font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>PRODUCTION ARCHITECTURE SPECIFICATION</span>
                  </div>

                  {blueprint.engine && (
                    <span className="text-[11px] font-mono text-neutral-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                      {blueprint.engine}
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2">
                  {blueprint.projectTitle}
                </h3>
                <p className="text-gold font-mono text-xs sm:text-sm mb-4">
                  ✦ {blueprint.tagline}
                </p>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  {blueprint.executiveSummary}
                </p>
              </div>

              {/* Blueprint Grid */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* 4 Core Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Tier Card */}
                  <div className="p-4 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">
                        Recommended Tier
                      </span>
                      <h4 className="font-heading font-bold text-sm text-white mb-2">
                        {blueprint.recommendedTier}
                      </h4>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <div className="text-gold font-mono font-black text-base">
                        {blueprint.recommendedInvestment.inr}
                        <span className="text-neutral-400 text-xs font-normal"> / {blueprint.recommendedInvestment.usd}</span>
                      </div>
                      <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3 text-gold" />
                        {blueprint.recommendedInvestment.timeline}
                      </span>
                    </div>
                  </div>

                  {/* LCP Speed */}
                  <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/30 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                        Speed Target (LCP)
                      </span>
                      <div className="font-heading font-black text-2xl text-emerald-400 mb-1">
                        {blueprint.performanceBenchmarks.targetLCP}
                      </div>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <span className="text-[11px] font-mono text-neutral-300 flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-emerald-400" />
                        {blueprint.performanceBenchmarks.lighthouseScore}
                      </span>
                    </div>
                  </div>

                  {/* Conversion Uplift */}
                  <div className="p-4 rounded-2xl bg-black/60 border border-gold/30 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-gold uppercase tracking-wider block mb-1">
                        Conversion Multiplier
                      </span>
                      <div className="font-heading font-black text-xl text-gold mb-1">
                        {blueprint.performanceBenchmarks.expectedConversionUplift}
                      </div>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <span className="text-[11px] font-mono text-neutral-400">
                        Zero WordPress/Theme bloat
                      </span>
                    </div>
                  </div>

                  {/* Addons */}
                  <div className="p-4 rounded-2xl bg-black/60 border border-white/10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1">
                        Key Deliverables
                      </span>
                      <ul className="text-xs text-neutral-300 space-y-1">
                        {blueprint.recommendedAddons.slice(0, 3).map((addon, i) => (
                          <li key={i} className="flex items-center gap-1.5 truncate">
                            <CheckCircle2 className="w-3 h-3 text-gold shrink-0" />
                            <span className="truncate">{addon}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <span className="text-[10px] font-mono text-gold">
                        + Full GitHub Handover
                      </span>
                    </div>
                  </div>
                </div>

                {/* System Architecture Tech Stack Matrix */}
                <div className="p-6 rounded-2xl bg-black/70 border border-white/10">
                  <div className="flex items-center gap-2 mb-4 text-xs font-mono text-gold uppercase tracking-wider font-bold">
                    <Layers className="w-4 h-4 text-gold" />
                    <span>Next.js 16 Edge Architecture Topology</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <span className="text-[11px] font-mono text-neutral-400 block mb-2 font-semibold">
                        01 // FRONTEND CORE
                      </span>
                      <ul className="space-y-1.5">
                        {blueprint.systemArchitecture.frontend.map((item, idx) => (
                          <li key={idx} className="text-xs font-mono text-neutral-300 flex items-start gap-1.5">
                            <span className="text-gold text-[10px] mt-0.5">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-neutral-400 block mb-2 font-semibold">
                        02 // BACKEND &amp; APIS
                      </span>
                      <ul className="space-y-1.5">
                        {blueprint.systemArchitecture.backend.map((item, idx) => (
                          <li key={idx} className="text-xs font-mono text-neutral-300 flex items-start gap-1.5">
                            <span className="text-gold text-[10px] mt-0.5">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-neutral-400 block mb-2 font-semibold">
                        03 // DATABASE &amp; CACHE
                      </span>
                      <ul className="space-y-1.5">
                        {blueprint.systemArchitecture.database.map((item, idx) => (
                          <li key={idx} className="text-xs font-mono text-neutral-300 flex items-start gap-1.5">
                            <span className="text-gold text-[10px] mt-0.5">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono text-neutral-400 block mb-2 font-semibold">
                        04 // EDGE CDN &amp; DEPLOY
                      </span>
                      <ul className="space-y-1.5">
                        {blueprint.systemArchitecture.edgeAndCdn.map((item, idx) => (
                          <li key={idx} className="text-xs font-mono text-neutral-300 flex items-start gap-1.5">
                            <span className="text-gold text-[10px] mt-0.5">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 4-Phase Sprint Roadmap */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-xs font-mono text-gold uppercase tracking-wider font-bold">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>4-Phase Engineering Sprint Timeline</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {blueprint.sprintMilestones.map((m, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-obsidian-950 border border-white/5 relative">
                        <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                          <span className="text-gold font-bold">{m.phase}</span>
                          <span className="text-neutral-400">{m.duration}</span>
                        </div>
                        <h5 className="font-heading font-bold text-sm text-white mb-1.5">
                          {m.title}
                        </h5>
                        <p className="text-neutral-400 text-xs font-light">
                          {m.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SRB Advantage Teardown */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gold/5 border border-gold/25 text-neutral-200 text-xs sm:text-sm font-light leading-relaxed">
                  <div className="font-mono text-gold text-xs uppercase tracking-wider font-bold mb-1.5 flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-gold" />
                    <span>The SRB Studio Performance Guarantee:</span>
                  </div>
                  {blueprint.srbAdvantageAnalysis}
                </div>

                {/* Action CTA Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleCopySpec}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white font-mono text-xs transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? "Copied Spec!" : "Copy Spec"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDispatch}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-mono text-xs transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>WhatsApp Blueprint</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookSprint}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold via-amber-400 to-gold text-black font-heading font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-[1.02] transition-transform"
                  >
                    <span>Book Sprint With This Blueprint</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
