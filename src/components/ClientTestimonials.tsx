"use client";

import { Star, Quote, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function ClientTestimonials() {
  const testimonials = [
    {
      author: "Eng. Tariq Al Hashimi",
      role: "Executive Director",
      company: "Al Hashimi Electromechanical LLC",
      location: "Dubai, UAE",
      verified: "DEWA Golden Category 1st Place Contractor",
      rating: 5,
      quote:
        "SRB Studios engineered an authoritative corporate portal that matches our 36-year legacy in UAE infrastructure. The DEWA connected load estimator and sub-0.4s performance immediately won praise from Dubai government consultants and tier-1 master developers. Our high-value tender inquiries surged by over 320%.",
      projectLink: "alhashimillc.com",
    },
    {
      author: "Rashed K.",
      role: "Managing Director",
      company: "Kachoras Electromechanical LLC",
      location: "Dubai, UAE",
      verified: "Dubai Municipality G+1 License #578964",
      rating: 5,
      quote:
        "Our high-profile villa and infrastructure clients expect uncompromising precision. SRB Studios gave us a digital presence that reflects our Dubai Municipality G+1 engineering standards. The obsidian & gold aesthetic and mobile speed are breathtaking. Inquiries began surging within weeks of deployment.",
      projectLink: "kachoras.com",
    },
    {
      author: "Abhiram M.",
      role: "Head of Product",
      company: "DenBooks 360 Cloud ERP",
      location: "India (National Network)",
      verified: "Citizen Service Centers & POS Network",
      rating: 5,
      quote:
        "Managing multi-wallet cash drawers with pass-through government fees used to cause daily accounting discrepancies. SRB Studios built an ERP and POS engine that processes tens of thousands of ledger entries without a single hitch. 99.99% uptime and zero ledger desync.",
      projectLink: "denbooks.in",
    },
    {
      author: "Devon R.",
      role: "Community Infrastructure Lead",
      company: "Nexus Cloud Systems",
      location: "Distributed Global Node",
      verified: "Fastify & Discord.js v14 Cloud Automation",
      rating: 5,
      quote:
        "The fastest Discord automation bot and dashboard we have ever deployed. Real-time telemetry, 25ms webhook execution, and ironclad anti-raid defenses. Working with SRB Studios was seamless—delivered on time and exceeded every benchmark.",
      projectLink: "srb-nexus",
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5 bg-radial-hero">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" />
            <span>VERIFIED CLIENT SUCCESS // SOCIAL PROOF</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-4">
            Trusted By Engineering Giants &amp; <span className="text-gradient-gold">High-Growth Founders.</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            Read direct feedback from executive leadership across the UAE, GCC, and global markets.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, borderColor: "rgba(212, 175, 55, 0.6)" }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl bg-obsidian-900/90 border border-white/10 relative overflow-hidden flex flex-col justify-between shadow-2xl backdrop-blur-xl group"
            >
              {/* Quote icon background watermark */}
              <div className="absolute top-6 right-6 text-white/[0.03] group-hover:text-gold/[0.06] transition-colors pointer-events-none">
                <Quote className="w-20 h-20" />
              </div>

              <div>
                {/* Star rating & verified badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{item.verified}</span>
                  </div>
                </div>

                {/* Quote body */}
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-8 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-base text-white group-hover:text-gold transition-colors">
                    {item.author}
                  </h4>
                  <p className="text-xs text-neutral-400 font-mono">
                    {item.role} • <span className="text-neutral-300">{item.company}</span>
                  </p>
                  <p className="text-[11px] text-neutral-500 font-mono mt-0.5">{item.location}</p>
                </div>

                <div className="text-right">
                  <span className="text-[11px] font-mono text-gold border border-gold/30 bg-gold/10 px-2.5 py-1 rounded-lg">
                    {item.projectLink}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
