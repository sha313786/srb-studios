"use client";

import { Gauge, CheckCircle2, XCircle, Sparkles } from "lucide-react";

export default function PerformanceSpeedometer() {
  const metrics = [
    { label: "Performance", score: "100", color: "text-emerald-400" },
    { label: "Accessibility", score: "100", color: "text-emerald-400" },
    { label: "Best Practices", score: "100", color: "text-emerald-400" },
    { label: "SEO Rating", score: "100", color: "text-emerald-400" },
  ];

  return (
    <section id="performance" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/10 bg-black/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-gold text-xs font-mono uppercase tracking-widest mb-3">
            <Gauge className="w-3.5 h-3.5" />
            <span>05 // BENCHMARK VERIFICATION</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Sub-Second Speed. Zero Compromises.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Every 100ms of latency costs conversion rate. We engineer our web applications directly on modern component architectures to guarantee pristine Lighthouse scores and instant user experience.
          </p>
        </div>

        {/* 4 Score Gauges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-obsidian-900 border border-gold/20 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-gold/50 transition-colors"
            >
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500/30 flex items-center justify-center mb-3 group-hover:border-emerald-400 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-all">
                <span className="font-heading font-black text-2xl text-emerald-400">
                  {m.score}
                </span>
              </div>
              <span className="font-heading font-bold text-white text-sm mb-1">
                {m.label}
              </span>
              <span className="text-neutral-500 text-[10px] font-mono uppercase">
                Google Lighthouse
              </span>
            </div>
          ))}
        </div>

        {/* Architectural Comparison Table */}
        <div className="rounded-3xl border border-gold/20 bg-obsidian-900 overflow-hidden shadow-2xl">
          <div className="p-6 bg-black/40 border-b border-white/5 flex items-center justify-between">
            <span className="font-mono text-xs text-gold uppercase tracking-wider font-semibold">
              Architecture Benchmark Breakdown
            </span>
            <span className="text-neutral-400 text-xs font-mono">Real-World Tests</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 font-mono text-[11px] uppercase text-neutral-400 border-b border-white/10">
                <tr>
                  <th className="py-3 px-6">Metric / Feature</th>
                  <th className="py-3 px-6 text-rose-400">Typical Legacy Agencies</th>
                  <th className="py-3 px-6 text-gold font-bold">SRB Studio Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-neutral-300 font-mono">
                <tr>
                  <td className="py-4 px-6 font-sans font-semibold text-white">
                    Largest Contentful Paint (LCP)
                  </td>
                  <td className="py-4 px-6 text-rose-300 flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>2.8s – 4.5s (Sluggish)</span>
                  </td>
                  <td className="py-4 px-6 text-emerald-400 font-bold">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>0.38s (Instantaneous)</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-6 font-sans font-semibold text-white">
                    Tech Stack &amp; Bloat
                  </td>
                  <td className="py-4 px-6 text-neutral-400">
                    Heavy CMS themes + 35 third-party plugins
                  </td>
                  <td className="py-4 px-6 text-gold font-bold">
                    Next.js + TypeScript + Tailwind CSS
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-6 font-sans font-semibold text-white">
                    Global Edge Pre-Rendering
                  </td>
                  <td className="py-4 px-6 text-neutral-400">
                    Slow single-origin shared hosting
                  </td>
                  <td className="py-4 px-6 text-emerald-400 font-bold">
                    Worldwide CDN Edge (sub-50ms TTFB)
                  </td>
                </tr>

                <tr>
                  <td className="py-4 px-6 font-sans font-semibold text-white">
                    Code Ownership
                  </td>
                  <td className="py-4 px-6 text-neutral-400">
                    Vendor lock-in &amp; proprietary licenses
                  </td>
                  <td className="py-4 px-6 text-gold font-bold">
                    100% Source Code &amp; Repo Ownership
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
