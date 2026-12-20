"use client";

import Image from "next/image";
import { Globe, CheckCircle2, Receipt, ShieldCheck, Layers, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
  className?: string;
}

/**
 * Renders a crisp live-built showcase frame for Digital Den and DenBooks
 * (so outdated baked-in "360" text and old URLs never appear),
 * and falls back to the standard high-res poster for all other projects.
 */
export default function ProjectVisual({
  project,
  compact = false,
  className = "",
}: ProjectVisualProps) {
  if (project.id === "digitalden") {
    return (
      <div
        className={`relative w-full h-full bg-[#040914] overflow-hidden flex flex-col ${className}`}
      >
        {/* Subtle technical grid */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-sky-500/15 blur-3xl" />

        {/* Browser Bar with real live URL */}
        <div className="relative z-10 px-4 py-2.5 border-b border-white/10 bg-[#060d1c]/90 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] font-mono text-sky-200/90 truncate max-w-[65%]">
            <Globe className="w-3 h-3 text-sky-400 shrink-0" />
            <span className="truncate">digitalden.denbooks.in</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 uppercase tracking-wider shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        {/* Body */}
        <div
          className={`relative z-10 flex-1 grid ${
            compact ? "grid-cols-[96px_1fr] gap-4 p-4" : "grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-10"
          } items-center`}
        >
          {/* Clean uploaded Digital Den logo */}
          <div
            className={`${
              compact ? "w-24 h-24 rounded-xl" : "md:col-span-5 aspect-square max-w-[300px] w-full mx-auto rounded-2xl"
            } relative overflow-hidden border border-sky-400/25 bg-[#030a1c] shadow-2xl`}
          >
            <Image
              src="/assets/images/digital-den-logo-clean.jpg"
              alt="Digital Den"
              fill
              className="object-cover"
              sizes={compact ? "120px" : "320px"}
            />
          </div>

          {/* Crisp metadata copy (NO 360) */}
          <div className={compact ? "min-w-0" : "md:col-span-7 space-y-5"}>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase mb-1.5">
                Citizen Services · Digital Partner Hub
              </p>
              <h3
                className={`font-heading font-semibold tracking-[-0.03em] text-white leading-tight ${
                  compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-5xl"
                }`}
              >
                DIGITAL <span className="text-sky-400">DEN</span>
              </h3>
              {!compact && (
                <p className="text-sm sm:text-base text-slate-300 font-light mt-3 max-w-lg leading-relaxed">
                  Online document services, printing &amp; govt portals with a
                  guided 3-step booking funnel and real-time request status
                  tracking.
                </p>
              )}
            </div>

            {!compact && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-sky-400 font-mono text-[10px] tracking-[0.14em] uppercase mb-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Booking Funnel</span>
                  </div>
                  <p className="text-sm font-medium text-white">3-Step Guided Flow</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Service selection &amp; checklist
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] tracking-[0.14em] uppercase mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Live Tracking</span>
                  </div>
                  <p className="text-sm font-medium text-white">/request-status</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Mobile-first status lookup
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "denbooks") {
    return (
      <div
        className={`relative w-full h-full bg-[#06090f] overflow-hidden flex flex-col ${className}`}
      >
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(232,184,75,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,184,75,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-signal/12 blur-3xl" />

        {/* Browser Bar with real live URL */}
        <div className="relative z-10 px-4 py-2.5 border-b border-white/10 bg-[#080b12]/90 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] font-mono text-paper/90 truncate max-w-[65%]">
            <Globe className="w-3 h-3 text-signal shrink-0" />
            <span className="truncate">denbooks.in</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 uppercase tracking-wider shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        {/* Body */}
        <div
          className={`relative z-10 flex-1 grid ${
            compact ? "grid-cols-[88px_1fr] gap-4 p-4" : "grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-10"
          } items-center`}
        >
          {/* Cropped clean emblem (shows only the D + receipt icon, hiding the old baked-in "360" text) */}
          <div
            className={`${
              compact ? "w-22 h-22 rounded-xl" : "md:col-span-5 aspect-square max-w-[260px] w-full mx-auto rounded-2xl"
            } relative overflow-hidden border border-sky-400/20 bg-[#04070d] shadow-2xl flex items-center justify-center`}
          >
            <div className="relative w-full h-[64%] overflow-hidden -mt-1">
              <Image
                src="/assets/images/denbooks-logo.png"
                alt="DenBooks icon"
                fill
                className="object-cover object-[50%_18%] scale-[1.25]"
                sizes={compact ? "120px" : "280px"}
              />
            </div>
          </div>

          {/* Crisp metadata copy (NO 360) */}
          <div className={compact ? "min-w-0" : "md:col-span-7 space-y-5"}>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-signal uppercase mb-1.5">
                Cloud Operating Suite · Our Product
              </p>
              <h3
                className={`font-heading font-semibold tracking-[-0.03em] text-white leading-tight ${
                  compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-5xl"
                }`}
              >
                DEN<span className="text-sky-400">BOOKS</span>
              </h3>
              {!compact && (
                <p className="text-sm sm:text-base text-slate-300 font-light mt-3 max-w-lg leading-relaxed">
                  Operating suite and POS engineered for Citizen Service Centers
                  with multi-wallet ledgers, thermal receipts, and WhatsApp
                  khata billing.
                </p>
              )}
            </div>

            {!compact && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-signal font-mono text-[10px] tracking-[0.14em] uppercase mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Cloud Ledger</span>
                  </div>
                  <p className="text-sm font-medium text-white">Multi-Wallet Safe</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Pass-through fee isolation
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-sky-400 font-mono text-[10px] tracking-[0.14em] uppercase mb-1.5">
                    <Receipt className="w-3.5 h-3.5" />
                    <span>Thermal POS</span>
                  </div>
                  <p className="text-sm font-medium text-white">ESC/POS &amp; WhatsApp</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Receipts &amp; khata reminders
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Default: use existing high-res poster image
  return (
    <Image
      src={project.image}
      alt={project.title}
      fill
      className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] ${className}`}
      sizes="(max-width: 1280px) 100vw, 1280px"
    />
  );
}
