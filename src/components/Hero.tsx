"use client";

import Image from "next/image";
import Link from "next/link";
import { Zap, Rocket, Gem, Lock, ArrowRight, ArrowDown, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import TextScramble from "./TextScramble";
import InteractiveTerminal from "./InteractiveTerminal";
import AnimatedCounter from "./AnimatedCounter";

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  return (
    <section className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-hero">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 grid-background opacity-35 pointer-events-none" />

      {/* Floating 3D Perspective Project Mockups with Parallax Depth (Desktop) */}
      <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none overflow-hidden hidden xl:block">
        {/* Floating Mockup Left (DenBooks) */}
        <motion.div
          animate={{
            y: [-14, 14, -14],
            rotate: [-10, -7, -10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-16 top-24 w-80 h-48 rounded-2xl border border-gold/40 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden opacity-60 hover:opacity-100 transition-opacity bg-black pointer-events-auto cursor-pointer group"
        >
          <Image
            src="/assets/images/denbooks-poster.png"
            alt="DenBooks Preview"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
            <span className="text-gold font-bold">DenBooks 360 ERP</span>
            <span className="text-emerald-400 font-semibold">0.38s LCP</span>
          </div>
        </motion.div>

        {/* Floating Mockup Right (Al Hashimi Dubai) */}
        <motion.div
          animate={{
            y: [16, -16, 16],
            rotate: [8, 11, 8],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-16 top-32 w-80 h-48 rounded-2xl border border-sky-400/40 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden opacity-60 hover:opacity-100 transition-opacity bg-black pointer-events-auto cursor-pointer group"
        >
          <Image
            src="/assets/images/alhashimi-poster.png"
            alt="Al Hashimi Preview"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
            <span className="text-sky-300 font-bold">Al Hashimi (Dubai)</span>
            <span className="text-gold font-semibold">DEWA 1st Place</span>
          </div>
        </motion.div>

        {/* Floating Mockup Center-Bottom (Kachoras Dubai G+1) */}
        <motion.div
          animate={{
            y: [12, -12, 12],
            rotate: [-4, -2, -4],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-1/4 -bottom-6 w-72 h-44 rounded-2xl border border-gold/40 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden opacity-50 hover:opacity-100 transition-opacity bg-black pointer-events-auto cursor-pointer group"
        >
          <Image
            src="/assets/images/kachoras-poster.jpg"
            alt="Kachoras Preview"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
            <span className="text-gold font-bold">kachoras.com</span>
            <span className="text-neutral-300 font-semibold">Dubai G+1 #578964</span>
          </div>
        </motion.div>
      </div>

      {/* Ambient Pulsing Radial Aura */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/15 rounded-full blur-[160px] pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto text-center flex flex-col items-center z-10">
        {/* Elite Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/40 text-gold text-xs font-mono mb-8 tracking-wide shadow-[0_0_30px_rgba(212,175,55,0.3)] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <TextScramble text="ELITE DIGITAL ARCHITECTURE // PRODUCTION LIVE" />
          <span className="text-gold/40">•</span>
          <span className="text-neutral-200 font-mono font-semibold">Q4 SPRINT SLOTS OPEN</span>
        </motion.div>

        {/* High-Converting Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05] max-w-4xl mb-6"
        >
          WE ENGINEER DIGITAL{" "}
          <span className="text-gradient-gold block sm:inline drop-shadow-[0_0_45px_rgba(212,175,55,0.45)]">
            ENGINES THAT SCALE
          </span>{" "}
          HIGH-TICKET REVENUE.
        </motion.h1>

        {/* Persuasive Sales Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          className="text-neutral-300 text-base sm:text-lg lg:text-xl max-w-3xl font-light leading-relaxed mb-8"
        >
          We build bespoke Next.js 16 web applications, luxury corporate authority platforms, and automated cloud systems. <span className="text-white font-medium">Sub-0.4s response times, guaranteed 100/100 Core Web Vitals, and 100% full intellectual property handover.</span>
        </motion.p>

        {/* Social Proof Authority Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10 text-xs font-mono text-neutral-300"
        >
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
            <span>Dubai DEWA 1st Place Proven</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dubai Municipality G+1 Approved</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
            <span>14-Day Delivery Sprint SLA</span>
          </div>
        </motion.div>

        {/* Dual Magnetic Conversion CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14"
        >
          <MagneticButton onClick={() => onOpenContact()} speed={0.3}>
            <div className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-10 py-4 rounded-xl bg-gradient-to-r from-gold via-gold-soft to-gold text-obsidian-950 font-heading font-extrabold text-sm uppercase tracking-wider hover:brightness-110 hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all">
              <span>Start Your Project</span>
              <div className="w-6 h-6 rounded-full bg-black/15 flex items-center justify-center group-hover:translate-x-1.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </MagneticButton>

          <MagneticButton speed={0.2}>
            <Link
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white/5 border border-white/15 text-neutral-200 font-heading font-semibold text-sm hover:bg-white/10 hover:border-gold/50 hover:text-white transition-all shadow-lg backdrop-blur-sm"
            >
              <Zap className="w-4 h-4 text-gold animate-bounce" />
              <span>Explore Flagship Work</span>
              <ArrowDown className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
          </MagneticButton>
        </motion.div>

        {/* Live Interactive CLI Terminal Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="w-full mb-14"
        >
          <InteractiveTerminal />
        </motion.div>

        {/* Live Credibility & Proof Strip with Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl"
        >
          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(212, 175, 55, 0.7)" }}
            className="flex items-center gap-3 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 backdrop-blur-md shadow-xl transition-all text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-gold" />
            </div>
            <div>
              <div className="text-white font-heading font-extrabold text-base tracking-tight leading-none mb-1">
                <AnimatedCounter to={100} suffix="%" />
              </div>
              <div className="text-neutral-400 text-xs font-mono leading-tight">
                Core Web Vitals
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(212, 175, 55, 0.7)" }}
            className="flex items-center gap-3 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 backdrop-blur-md shadow-xl transition-all text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center shrink-0">
              <Rocket className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <div className="text-white font-heading font-extrabold text-base tracking-tight leading-none mb-1">
                <AnimatedCounter to={0.38} decimals={2} suffix="s" />
              </div>
              <div className="text-neutral-400 text-xs font-mono leading-tight">
                Instant Global LCP
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(212, 175, 55, 0.7)" }}
            className="flex items-center gap-3 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 backdrop-blur-md shadow-xl transition-all text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Gem className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-white font-heading font-extrabold text-base tracking-tight leading-none mb-1">
                Zero Bloat
              </div>
              <div className="text-neutral-400 text-xs font-mono leading-tight">
                Pure Next.js 16
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(212, 175, 55, 0.7)" }}
            className="flex items-center gap-3 p-4 rounded-2xl bg-obsidian-900/80 border border-white/10 backdrop-blur-md shadow-xl transition-all text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-white font-heading font-extrabold text-base tracking-tight leading-none mb-1">
                <AnimatedCounter to={100} suffix="%" />
              </div>
              <div className="text-neutral-400 text-xs font-mono leading-tight">
                IP Code Ownership
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
