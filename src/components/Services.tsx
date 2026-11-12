"use client";

import { useState } from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { services } from "@/data/services";
import { formatCurrency } from "@/lib/utils";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/10 bg-black/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-1.5 text-gold text-xs font-mono uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>03 // TRANSPARENT PRICING</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
              What We Build &amp; Deliver
            </h2>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center self-start md:self-end bg-obsidian-900 border border-gold/20 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                currency === "INR"
                  ? "bg-gold text-obsidian-950 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                currency === "USD"
                  ? "bg-gold text-obsidian-950 shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              $ USD
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((svc) => {
            const price = currency === "INR" ? svc.priceINR : svc.priceUSD;

            return (
              <article
                key={svc.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  svc.popular
                    ? "bg-obsidian-850 border-2 border-gold shadow-2xl shadow-gold/15 lg:-translate-y-2"
                    : "bg-obsidian-900/90 border border-gold/20 hover:border-gold/50"
                }`}
              >
                {/* Popular Pill */}
                {svc.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold to-gold-amber text-obsidian-950 font-heading font-black text-[11px] uppercase tracking-wider shadow-lg">
                    ★ Most Requested Package
                  </div>
                )}

                <div>
                  {/* Top Metadata */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-gold/70">{svc.index} // SPEC</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-[11px] font-mono">
                      {svc.timeline}
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-2xl text-white mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {svc.description}
                  </p>

                  {/* Pricing Box */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 mb-6">
                    <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
                      Starting Investment
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading font-black text-3xl sm:text-4xl text-gold">
                        {formatCurrency(price, currency)}
                      </span>
                      <span className="text-neutral-400 text-xs font-mono">/ fixed scope</span>
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400 mt-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                      <span>{svc.deliverables}</span>
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-3 mb-8">
                    {svc.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <div className="w-4 h-4 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-gold" />
                        </div>
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Button */}
                <button
                  type="button"
                  onClick={() => onSelectService(svc.title)}
                  className={`w-full py-3.5 px-4 rounded-xl font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    svc.popular
                      ? "bg-gold text-obsidian-950 hover:bg-gold-soft shadow-lg shadow-gold/25"
                      : "bg-white/5 border border-gold/30 text-gold hover:bg-gold hover:text-obsidian-950"
                  }`}
                >
                  <span>Start this Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
