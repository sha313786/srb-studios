"use client";

import { Search, Compass, Code2, Rocket, ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discovery & Blueprint",
      desc: "We analyze your exact target audience, conversion goals, and technical specs to design a clear development roadmap and fixed-price quotation.",
    },
    {
      number: "02",
      icon: Compass,
      title: "Haute UI/UX Prototype",
      desc: "Crafting the bespoke visual system in dark obsidian & gold, mobile responsive wireframes, and interactive micro-interactions.",
    },
    {
      number: "03",
      icon: Code2,
      title: "Clean Next.js Engineering",
      desc: "Full production build using Next.js, React, TypeScript, and Tailwind CSS. We integrate database schemas, payment gateways, and WhatsApp triggers.",
    },
    {
      number: "04",
      icon: Rocket,
      title: "Edge Launch & Handover",
      desc: "Prerendering, zero-downtime deployment to Vercel/GitHub Pages, Lighthouse 100/100 audit, and complete GitHub repository handover.",
    },
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-mono text-xs uppercase tracking-widest block mb-2">
            06 // HOW WE OPERATE
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Our 4-Step Engineering Sprint
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Zero ambiguity. Direct developer collaboration, weekly staging deployments, and guaranteed timelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-obsidian-900/80 border border-gold/15 flex flex-col justify-between hover:border-gold/40 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-gold/60">{s.number} // PHASE</span>
                    <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
