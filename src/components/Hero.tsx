"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SRBBridgeCard from "./SRBBridgeCard";

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

const disciplines = [
  "Websites",
  "Engineering Portals",
  "SaaS & ERP",
  "Automation & Bots",
];

export default function Hero({ onOpenContact }: HeroProps) {
  return (
    <section className="relative pt-10 sm:pt-14 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-hero">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Columns — Editorial Headline & Actions */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5 label-mono text-muted mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block" />
              <span>Digital Engineering Studio · India</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.6rem,6vw,4.75rem)] font-medium tracking-[-0.035em] leading-[1.02] text-paper mb-6"
            >
              We build digital{" "}
              <span className="text-signal">systems that perform</span>{" "}
              like assets.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-muted text-base sm:text-lg font-light leading-[1.68] max-w-xl mb-9"
            >
              Bespoke websites, Dubai-grade corporate engineering portals, cloud
              ERP suites, and automation platforms. Clean Next.js code, fast
              edge delivery, and full repository ownership.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5 mb-6"
            >
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-sm transition-all active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-line-strong bg-elevated/40 hover:border-paper/40 text-paper font-medium text-sm transition-all"
              >
                <span>View Our Work</span>
              </Link>
            </motion.div>

            {/* Estimator text link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-12"
            >
              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-signal transition-colors"
              >
                <span>Calculate your budget</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* Discipline Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="pt-6 border-t border-line"
            >
              <span className="label-mono text-[10px] text-muted block mb-3">
                What We Do
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-paper/80 font-light">
                {disciplines.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-5">
                    <span>{item}</span>
                    {idx < disciplines.length - 1 && (
                      <span className="w-1 h-1 rounded-full bg-signal/60" />
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns — Interactive SRB Bridge Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SRBBridgeCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
