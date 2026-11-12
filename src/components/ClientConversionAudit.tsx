"use client";

import { useState } from "react";
import { Zap, AlertTriangle, CheckCircle2, TrendingUp, ArrowRight, Gauge } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

interface ClientConversionAuditProps {
  onOpenContact?: () => void;
}

export default function ClientConversionAudit({ onOpenContact }: ClientConversionAuditProps) {
  const [traffic, setTraffic] = useState<number>(10000);

  // Conversion economics:
  // Average site conversion: ~1.2% (at 4.2s load time)
  // Sub-0.4s Next.js 16 site conversion: ~2.9% (approx 2.4x uplift)
  const currentLeads = Math.round((traffic * 0.012));
  const srbLeads = Math.round((traffic * 0.029));
  const extraLeads = srbLeads - currentLeads;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5 bg-black/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <Gauge className="w-3.5 h-3.5 text-gold" />
            <span>BUSINESS IMPACT AUDIT // REVENUE ENGINE</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            A Slow Website Costs You <span className="text-gradient-gold">53% of Your Inquiries.</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            Google’s official research proves that 1 in 2 visitors bounce if a page takes longer than 3 seconds to load. We engineer architectures that load in 0.38 seconds, doubling your inbound conversions.
          </p>
        </div>

        {/* Live Comparison Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Box 1: The Outdated Agency / WordPress Site */}
          <div className="p-8 rounded-3xl bg-obsidian-900/90 border border-rose-500/30 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-rose-500/20 border-b border-l border-rose-500/30 text-rose-400 font-mono text-[11px] rounded-bl-2xl font-semibold">
              THE STATUS QUO
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">Ordinary WordPress / Agency Build</h3>
                  <p className="text-xs font-mono text-neutral-400">Heavy page-builders, 40+ plugins, unoptimized servers</p>
                </div>
              </div>

              {/* Sluggish Metrics */}
              <div className="space-y-4 mb-8">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-400">Page Load Time (LCP)</span>
                    <span className="text-rose-400 font-bold">4.2s (Sluggish)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full w-[85%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-400">Google Lighthouse Score</span>
                    <span className="text-rose-400 font-bold">48 / 100 (Failing Core Web Vitals)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full w-[48%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-400">Mobile Bounce Rate</span>
                    <span className="text-rose-400 font-bold">62% Drop-off</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full w-[62%]" />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 text-xs text-rose-300 font-light leading-relaxed">
                ⚠️ Over half of paid ad clicks, high-ticket investors, and prospective enterprise clients click away before reading your value proposition.
              </div>
            </div>
          </div>

          {/* Box 2: SRB Studios Next.js 16 Edge Architecture */}
          <div className="p-8 rounded-3xl bg-obsidian-900/90 border border-gold/50 relative overflow-hidden flex flex-col justify-between shadow-[0_0_50px_rgba(212,175,55,0.15)]">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gold/20 border-b border-l border-gold/40 text-gold font-mono text-[11px] rounded-bl-2xl font-bold">
              SRB STUDIOS STANDARD
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">SRB Studios Engineered System</h3>
                  <p className="text-xs font-mono text-gold">Next.js 16, Global Edge prerendering, zero bloat</p>
                </div>
              </div>

              {/* Ultra-Fast Metrics */}
              <div className="space-y-4 mb-8">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-300">Page Load Time (LCP)</span>
                    <span className="text-gold font-bold">0.38s (Instantaneous)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-gold rounded-full w-[100%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-300">Google Lighthouse Score</span>
                    <span className="text-emerald-400 font-bold">100 / 100 (Triple Digits SLA)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-[100%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-neutral-300">Conversion Rate Multiplier</span>
                    <span className="text-emerald-400 font-bold">+140% to +240% Inbound Surge</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-[95%]" />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gold/10 border border-gold/30 text-xs text-neutral-200 font-light leading-relaxed">
                ✨ Zero waiting time. Instant perception of luxury, authority, and financial stability. Clients stay, read your testimonials, and submit RFQs.
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Client ROI Slider */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-obsidian-900 to-black border border-white/10 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-mono text-gold uppercase tracking-wider font-semibold mb-1">
                INTERACTIVE ROI ESTIMATOR
              </div>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
                Calculate Your Revenue &amp; Lead Recovery
              </h3>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-neutral-400 block">ESTIMATED TRAFFIC</span>
              <span className="text-2xl font-mono font-bold text-gold">
                {traffic.toLocaleString()} visitors/mo
              </span>
            </div>
          </div>

          {/* Slider input */}
          <div className="mb-10">
            <input
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={traffic}
              onChange={(e) => setTraffic(Number(e.target.value))}
              className="w-full h-2.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <div className="flex justify-between text-[11px] font-mono text-neutral-500 mt-2">
              <span>1,000 visitors</span>
              <span>25,000 visitors</span>
              <span>50,000 visitors</span>
              <span>100,000 visitors</span>
            </div>
          </div>

          {/* Calculated Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="p-5 rounded-2xl bg-black/60 border border-white/10">
              <span className="text-xs font-mono text-neutral-400 block mb-1">Standard Inquiries</span>
              <div className="text-2xl sm:text-3xl font-heading font-bold text-neutral-300">
                ~{currentLeads} <span className="text-xs font-mono font-normal text-neutral-500">leads/mo</span>
              </div>
              <span className="text-[11px] text-neutral-500 font-mono mt-1 block">At 1.2% base conversion</span>
            </div>

            <div className="p-5 rounded-2xl bg-gold/10 border border-gold/40">
              <span className="text-xs font-mono text-gold block mb-1">SRB Next.js 16 Inquiries</span>
              <div className="text-2xl sm:text-3xl font-heading font-black text-gold">
                ~{srbLeads} <span className="text-xs font-mono font-normal text-gold/80">leads/mo</span>
              </div>
              <span className="text-[11px] text-gold/70 font-mono mt-1 block">At 2.9% sub-0.4s speed conversion</span>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40">
              <span className="text-xs font-mono text-emerald-400 block mb-1">Net Recovered Clients</span>
              <div className="text-2xl sm:text-3xl font-heading font-black text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                <span>+{extraLeads}</span>
                <span className="text-xs font-mono font-normal text-emerald-400/80">leads/mo</span>
              </div>
              <span className="text-[11px] text-emerald-400/70 font-mono mt-1 block">+142% additional high-ticket opportunities</span>
            </div>
          </div>

          {/* Action Callout */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
              <span className="text-xs sm:text-sm text-neutral-300 font-light">
                Ready to stop losing high-ticket clients to sluggish websites? Let&apos;s build your custom system.
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact && onOpenContact()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shrink-0"
            >
              <span>Audit My Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
