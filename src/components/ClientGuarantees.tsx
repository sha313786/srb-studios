"use client";

import { ShieldCheck, Zap, Clock, Key, Award, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ClientGuaranteesProps {
  onOpenContact?: () => void;
}

export default function ClientGuarantees({ onOpenContact }: ClientGuaranteesProps) {
  const guarantees = [
    {
      icon: Zap,
      title: "100/100 Core Web Vitals SLA",
      color: "gold",
      description:
        "Every page we engineer is audited against Google Lighthouse. We guarantee sub-0.4s load speed and green scores across Performance, SEO, and Accessibility.",
    },
    {
      icon: Clock,
      title: "14-Day Delivery Sprint Guarantee",
      color: "sky",
      description:
        "No open-ended timelines or scope creep. We commit to a strict, milestone-locked sprint schedule. If we deliver past the agreed launch date, you get an automatic 10% invoice credit.",
    },
    {
      icon: Key,
      title: "100% Intellectual Property Handover",
      color: "emerald",
      description:
        "Zero vendor lock-in. All TypeScript code, Next.js components, database migrations, and design assets are pushed directly to your private GitHub repository with 100% commercial ownership.",
    },
    {
      icon: ShieldCheck,
      title: "Direct Principal Architect Access",
      color: "indigo",
      description:
        "No endless email tickets or junior developer middle-men. You collaborate directly with our lead architects on a dedicated VIP WhatsApp channel with < 5 min response time.",
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5 bg-black/60">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <Award className="w-3.5 h-3.5 text-gold" />
            <span>RISK-FREE COMMITMENT // CLIENT SLAS</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            The 4 Non-Negotiable <span className="text-gradient-gold">Client Guarantees.</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            We eliminate all risk for our clients. Here is the contractual standard we deliver on every single build.
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6, borderColor: "rgba(212, 175, 55, 0.6)" }}
                className="p-6 rounded-2xl bg-obsidian-900 border border-white/10 flex flex-col justify-between shadow-xl transition-all"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-gold">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span>CONTRACTUAL GUARANTEE</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* High-Ticket Conversion Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-gold/15 via-obsidian-900 to-gold/10 border border-gold/40 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_0_50px_rgba(212,175,55,0.2)]">
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-xs font-mono text-gold uppercase tracking-widest font-semibold block mb-2">
              READY FOR A WORLD-CLASS DIGITAL PRESENCE?
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight mb-3">
              Schedule Your 15-Minute Technical Discovery Call.
            </h3>
            <p className="text-neutral-300 text-sm font-light leading-relaxed">
              No sales pitches. We review your current bottlenecks, architect a custom sprint scope, and provide a fixed-price quotation within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact && onOpenContact()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gold text-obsidian-950 font-heading font-extrabold text-sm uppercase tracking-wider hover:brightness-110 shadow-lg transition-all"
            >
              <span>Book Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/917559084152?text=Hello%20SRB%20Studio%2C%20I%20want%20to%20discuss%20a%20high-ticket%20project%20for%20my%20company."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs hover:border-gold/50 transition-all"
            >
              <span>WhatsApp Direct ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
