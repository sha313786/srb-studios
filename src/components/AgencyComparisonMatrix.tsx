"use client";

import { Check, X, ShieldAlert, Sparkles, Zap, ShieldCheck } from "lucide-react";

export default function AgencyComparisonMatrix() {
  const comparisonData = [
    {
      feature: "Architecture & Framework",
      competitor: "Bloated WordPress themes, 40+ plugins, or slow page builders (Elementor/Divi)",
      srbStudio: "Bespoke Next.js 16 + React 19 + TypeScript. Clean handcrafted architecture with zero bloat.",
      srbHighlight: true,
    },
    {
      feature: "Page Load Speed (LCP)",
      competitor: "3.5s – 6.0s. Heavy scripts that cause 53% of mobile visitors to bounce immediately.",
      srbStudio: "0.38s Global Edge CDN delivery. Instantaneous rendering across UAE, US, Europe & India.",
      srbHighlight: true,
    },
    {
      feature: "Google Core Web Vitals SLA",
      competitor: "Failing red or orange scores (35–65). Dragging down Google SEO rankings and ad quality scores.",
      srbStudio: "Guaranteed 100/100 Lighthouse performance. Perfect green scores across Performance, SEO, and A11y.",
      srbHighlight: true,
    },
    {
      feature: "Intellectual Property Ownership",
      competitor: "Vendor lock-in, proprietary builders, or hidden monthly fees to keep code running.",
      srbStudio: "100% full code & IP handover. Direct push to your private GitHub repository with full commercial rights.",
      srbHighlight: true,
    },
    {
      feature: "Engineering & Communication",
      competitor: "Passed between account managers and outsourced junior developers. Slow email responses.",
      srbStudio: "Direct 1-on-1 access to Principal Architects on WhatsApp. Real-time engineering answers in < 5 mins.",
      srbHighlight: true,
    },
    {
      feature: "Turnaround & Timeline Guarantee",
      competitor: "Months of scope creep, delayed sprints, and missed launch targets with no accountability.",
      srbStudio: "Strict 14-Day Rapid Sprint SLA. If we miss the agreed production launch date, receive a 10% credit.",
      srbHighlight: true,
    },
    {
      feature: "Conversion & UX Craftsmanship",
      competitor: "Generic cookie-cutter templates that look identical to a thousand other websites.",
      srbStudio: "Bespoke obsidian & gold luxury design with kinetic typography, 3D tilt, and high-converting CTAs.",
      srbHighlight: true,
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" />
            <span>THE DEFINITIVE COMPARISON // WHY CHOOSE US</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            Why High-Ticket Brands <span className="text-gradient-gold">Fire Their Old Agencies</span> And Hire SRB Studios.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            See the engineering difference between generic template builders and our high-performance digital architectures.
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="rounded-3xl border border-white/10 bg-obsidian-900/90 overflow-hidden shadow-2xl backdrop-blur-xl">
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10 bg-black/60 text-xs font-mono">
            <div className="p-4 sm:p-5 md:col-span-4 text-neutral-400 font-semibold uppercase tracking-wider">
              Engineering Capability
            </div>
            <div className="p-4 sm:p-5 md:col-span-4 text-rose-400/90 font-semibold uppercase tracking-wider flex items-center gap-2 border-t md:border-t-0 md:border-l border-white/10">
              <X className="w-4 h-4 text-rose-500" />
              <span>Generic Agencies &amp; Freelancers</span>
            </div>
            <div className="p-4 sm:p-5 md:col-span-4 bg-gold/10 text-gold font-bold uppercase tracking-wider flex items-center gap-2 border-t md:border-t-0 md:border-l border-gold/30">
              <Zap className="w-4 h-4 text-gold" />
              <span>SRB Studios (Engineering-First)</span>
            </div>
          </div>

          {/* Table Body Rows */}
          <div className="divide-y divide-white/5">
            {comparisonData.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 hover:bg-white/[0.02] transition-colors text-xs sm:text-sm"
              >
                {/* Column 1: Feature Title */}
                <div className="p-4 sm:p-5 md:col-span-4 font-heading font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span>{row.feature}</span>
                </div>

                {/* Column 2: Competitor */}
                <div className="p-4 sm:p-5 md:col-span-4 text-neutral-400 font-light flex items-start gap-2.5 border-t md:border-t-0 md:border-l border-white/5">
                  <X className="w-4 h-4 text-rose-500/80 shrink-0 mt-0.5" />
                  <span>{row.competitor}</span>
                </div>

                {/* Column 3: SRB Studio */}
                <div className="p-4 sm:p-5 md:col-span-4 bg-gold/[0.03] text-neutral-200 font-normal flex items-start gap-2.5 border-t md:border-t-0 md:border-l border-gold/20">
                  <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span className="text-white font-medium">{row.srbStudio}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
