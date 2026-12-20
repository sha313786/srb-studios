"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkCard from "@/components/WorkCard";
import ClientConversionAudit from "@/components/ClientConversionAudit";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { projects } from "@/data/projects";

const modelSteps = [
  {
    num: "01",
    title: "Audit & Architecture",
    desc: "We define the real problem, information structure, and technical stack before writing a single line of code.",
  },
  {
    num: "02",
    title: "Focused Build Sprint",
    desc: "Bespoke UI, interactive tools, and edge-optimized Next.js engineering delivered in clean, transparent milestones.",
  },
  {
    num: "03",
    title: "Edge Launch & Ownership",
    desc: "Production deployment on global edge CDNs with full private GitHub repository handover and post-launch support.",
  },
];

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    "Corporate Marketing Site"
  );

  const handleOpenContact = (service?: string) => {
    if (service) setSelectedService(service);
    setIsContactOpen(true);
  };

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-void text-paper relative flex flex-col">
        {/* Cinematic one-time-per-session preloader */}
        <Preloader />

        {/* Subtle 12-column architectural vertical grid */}
        <div className="fixed inset-0 arch-grid pointer-events-none opacity-80 z-0" />

        {/* Architectural Numbered Sticky Header */}
        <Navbar onOpenContact={handleOpenContact} />

        <main className="flex-1 relative z-10">
          {/* Split 2-Column Hero with Interactive SRB Bridge Card */}
          <Hero onOpenContact={handleOpenContact} />

          {/* 01 — SELECTED WORK (Featured 3, full archive on /work) */}
          <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-line">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <div className="flex items-center gap-2.5 label-mono text-signal mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block" />
                    <span>Selected Work</span>
                  </div>
                  <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-medium tracking-[-0.03em] leading-[1.06] text-paper">
                    Featured <span className="text-signal">case studies.</span>
                  </h2>
                </div>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-muted hover:text-paper transition-colors self-start md:self-auto"
                >
                  <span>View all {projects.length} projects</span>
                  <ArrowRight className="w-3.5 h-3.5 text-signal" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 lg:gap-8">
                {featuredProjects.map((project) => (
                  <WorkCard
                    key={project.id}
                    project={project}
                    featuredSpan={project.spanFull}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 02 — THE MODEL */}
          <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-line bg-elevated/20">
            <div className="max-w-7xl mx-auto">
              <div className="max-w-2xl mb-14">
                <div className="flex items-center gap-2.5 label-mono text-signal mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block" />
                  <span>How We Deliver</span>
                </div>
                <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-medium tracking-[-0.03em] leading-[1.06] text-paper">
                  Simple process,{" "}
                  <span className="text-signal">clean delivery.</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {modelSteps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl border border-line bg-void/70 p-7 flex flex-col justify-between hover:border-signal/40 transition-colors"
                  >
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] text-signal block mb-6">
                        {step.num}
                      </span>
                      <h3 className="text-xl font-medium tracking-[-0.02em] text-paper mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted font-light leading-[1.7]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-muted hover:text-paper transition-colors"
                >
                  <span>Explore architecture &amp; benchmarks</span>
                  <ArrowRight className="w-3.5 h-3.5 text-signal" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-muted hover:text-paper transition-colors"
                >
                  <span>See services &amp; pricing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-signal" />
                </Link>
              </div>
            </div>
          </section>

          {/* 03 — IMPACT (Interactive Speed & ROI Audit — exclusive to Home) */}
          <ClientConversionAudit onOpenContact={handleOpenContact} />

          {/* 04 — START */}
          <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-line">
            <div className="max-w-7xl mx-auto">
              <div className="rounded-3xl border border-line bg-elevated/50 p-8 sm:p-14 relative overflow-hidden">
                <div className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full signal-radial-glow" />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2.5 label-mono text-signal mb-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block" />
                      <span>Start a Build</span>
                    </div>
                    <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium tracking-[-0.03em] leading-[1.04] text-paper mb-4">
                      Ready to build{" "}
                      <span className="text-signal">something sharp?</span>
                    </h2>
                    <p className="text-muted text-sm sm:text-base font-light leading-[1.7]">
                      Estimate your scope upfront or send a quick brief to get a
                      direct response from the studio.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <Link
                      href="/estimator"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-sm transition-colors"
                    >
                      <span>Calculate your budget</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleOpenContact()}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-line-strong text-paper hover:border-signal/60 font-medium text-sm transition-colors"
                    >
                      <span>Start a Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          preselectedService={selectedService}
        />
      </div>
    </SmoothScroll>
  );
}
