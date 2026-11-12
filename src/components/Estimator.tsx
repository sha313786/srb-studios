"use client";

import { useState, useMemo } from "react";
import { Calculator, Check, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { estimatorTiers, estimatorAddons } from "@/data/estimator";
import { formatCurrency } from "@/lib/utils";

interface EstimatorProps {
  onBookWithEstimate: (details: {
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  }) => void;
}

export default function Estimator({ onBookWithEstimate }: EstimatorProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedTierId, setSelectedTierId] = useState<string>("landing");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const selectedTier =
    estimatorTiers.find((t) => t.id === selectedTierId) || estimatorTiers[0];

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { totalAmount, totalDays } = useMemo(() => {
    const basePrice =
      currency === "INR" ? selectedTier.baseINR : selectedTier.baseUSD;
    let days = selectedTier.baseDays;

    let addonTotal = 0;
    selectedAddonIds.forEach((addonId) => {
      const addon = estimatorAddons.find((a) => a.id === addonId);
      if (addon) {
        addonTotal += currency === "INR" ? addon.costINR : addon.costUSD;
        days += addon.extraDays;
      }
    });

    return {
      totalAmount: basePrice + addonTotal,
      totalDays: Math.max(3, days),
    };
  }, [currency, selectedTier, selectedAddonIds]);

  const handleBook = () => {
    const activeAddonNames = selectedAddonIds
      .map((id) => estimatorAddons.find((a) => a.id === id)?.name || "")
      .filter(Boolean);

    onBookWithEstimate({
      tierName: selectedTier.name,
      totalAmount: formatCurrency(totalAmount, currency),
      estimatedDays: totalDays,
      addons: activeAddonNames,
    });
  };

  return (
    <section id="estimator" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-gold text-xs font-mono uppercase tracking-widest mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>04 // INTERACTIVE ESTIMATOR</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
              Instant Scope &amp; Cost Calculator
            </h2>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center bg-obsidian-900 border border-gold/20 p-1 rounded-xl self-start md:self-end">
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

        {/* Main Estimator Card */}
        <div className="rounded-3xl border border-gold/20 bg-obsidian-900/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Steps Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step 1: Tiers */}
              <div>
                <span className="text-gold font-mono text-xs uppercase tracking-wider block mb-3">
                  Step 01 // Select Base Architecture
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {estimatorTiers.map((tier) => {
                    const isSelected = tier.id === selectedTierId;
                    const price = currency === "INR" ? tier.baseINR : tier.baseUSD;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`p-4 rounded-2xl text-left border transition-all ${
                          isSelected
                            ? "bg-gold/15 border-gold shadow-lg shadow-gold/10"
                            : "bg-black/30 border-white/5 hover:border-gold/30 hover:bg-white/5"
                        }`}
                      >
                        <div className="text-2xl mb-2">{tier.icon}</div>
                        <div className="font-heading font-bold text-white text-sm mb-1">
                          {tier.name}
                        </div>
                        <div className="text-gold font-mono font-semibold text-xs">
                          {formatCurrency(price, currency)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Addons */}
              <div>
                <span className="text-gold font-mono text-xs uppercase tracking-wider block mb-3">
                  Step 02 // Optional High-Impact Add-Ons
                </span>
                <div className="space-y-2.5">
                  {estimatorAddons.map((addon) => {
                    const isChecked = selectedAddonIds.includes(addon.id);
                    const cost = currency === "INR" ? addon.costINR : addon.costUSD;

                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 cursor-pointer transition-all ${
                          isChecked
                            ? "bg-gold/10 border-gold/60 text-white"
                            : "bg-black/20 border-white/5 hover:border-white/20 text-neutral-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                              isChecked
                                ? "bg-gold border-gold text-obsidian-950"
                                : "border-white/20 bg-black/40"
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="font-heading font-semibold text-xs sm:text-sm">
                              {addon.name}
                            </div>
                            <div className="text-neutral-500 text-[11px]">
                              {addon.description}
                            </div>
                          </div>
                        </div>

                        <div className="font-mono text-xs text-gold whitespace-nowrap">
                          +{formatCurrency(cost, currency)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Summary Box */}
            <div className="lg:col-span-5 bg-black/50 border border-gold/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
                    Estimate Summary
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                    LIVE SYNC
                  </span>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <div className="text-xs text-neutral-500 font-mono uppercase mb-0.5">
                      Selected Architecture
                    </div>
                    <div className="text-white font-heading font-bold text-base">
                      {selectedTier.name}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-neutral-500 font-mono uppercase mb-0.5">
                      Estimated Turnaround
                    </div>
                    <div className="text-white font-heading font-bold text-base flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold" />
                      <span>~{totalDays} business days</span>
                    </div>
                  </div>

                  {selectedAddonIds.length > 0 && (
                    <div>
                      <div className="text-xs text-neutral-500 font-mono uppercase mb-1">
                        Active Add-Ons ({selectedAddonIds.length})
                      </div>
                      <div className="space-y-1">
                        {selectedAddonIds.map((id) => {
                          const addon = estimatorAddons.find((a) => a.id === id);
                          return (
                            <div
                              key={id}
                              className="text-xs text-neutral-300 font-mono flex items-center gap-1.5"
                            >
                              <span className="text-gold">•</span>
                              <span className="truncate">{addon?.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-obsidian-950 border border-gold/30 mb-6">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest mb-1">
                    Total Estimated Investment
                  </div>
                  <div className="font-heading font-black text-3xl sm:text-4xl text-gradient-gold">
                    {formatCurrency(totalAmount, currency)}
                  </div>
                  <div className="text-[11px] font-mono text-neutral-500 mt-1">
                    Transparent milestone billing (50% deposit / 50% on launch)
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleBook}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold via-gold-soft to-gold text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider hover:brightness-110 shadow-xl shadow-gold/20 flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <span>Book Project with this Spec</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-[11px] font-mono text-neutral-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Fixed price contract • No surprise agency invoices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
