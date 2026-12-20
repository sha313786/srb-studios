"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import WorkCard from "@/components/WorkCard";
import ContactModal from "@/components/ContactModal";
import { projects, projectCategories } from "@/data/projects";

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [isContactOpen, setIsContactOpen] = useState(false);

  const filtered =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const countFor = (cat: string) =>
    cat === "ALL"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-void text-paper relative flex flex-col">
        {/* Subtle 12-column architectural vertical grid */}
        <div className="fixed inset-0 arch-grid pointer-events-none opacity-80 z-0" />

        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        <main className="flex-1 relative z-10 pt-10 sm:pt-14 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Back link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 label-mono text-[10px] text-muted hover:text-paper transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            {/* Editorial Intro Banner */}
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-2.5 label-mono text-signal mb-4">
                <span className="w-1.5 h-1.5 bg-signal inline-block" />
                <span>Selected Work</span>
              </div>
              <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] font-medium tracking-[-0.03em] leading-[1.02] text-paper mb-5">
                Things we&apos;ve{" "}
                <span className="text-signal">brought to life.</span>
              </h1>
              <p className="text-muted text-sm sm:text-base font-light leading-[1.7] max-w-2xl">
                Every project below documents the real problem, our architectural
                approach, and what actually shipped—no vague claims, just live
                production systems.
              </p>
            </div>

            {/* Category Filter Bar with Live Item Counts */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pb-10 mb-10 border-b border-line">
              {projectCategories.map((cat) => {
                const active = activeCategory === cat;
                const count = countFor(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase border transition-all ${
                      active
                        ? "bg-paper text-void border-paper font-medium"
                        : "bg-elevated/40 text-muted border-line hover:border-line-strong hover:text-paper"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        active ? "text-void/70" : "text-white/35"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 2-Column Editorial Case Study Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 lg:gap-8">
              {filtered.map((project) => (
                <WorkCard
                  key={project.id}
                  project={project}
                  featuredSpan={activeCategory === "ALL" && project.spanFull}
                />
              ))}
            </div>

            {/* Bottom Conversion Band */}
            <section className="mt-24 rounded-3xl border border-line bg-elevated/50 p-8 sm:p-12 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full signal-radial-glow" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <span className="label-mono text-signal block mb-3">
                    Have a brief ready?
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-paper mb-3">
                    Let&apos;s build yours next.
                  </h2>
                  <p className="text-muted text-sm sm:text-base font-light">
                    Estimate your project scope in two minutes or talk directly
                    with us to lock in your build sprint.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <Link
                    href="/estimator"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-xs sm:text-sm transition-colors"
                  >
                    <span>Calculate your budget</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-line-strong text-paper hover:border-signal/60 font-medium text-xs sm:text-sm transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>

        <Footer />
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          preselectedService="Corporate Marketing Site"
        />
      </div>
    </SmoothScroll>
  );
}
