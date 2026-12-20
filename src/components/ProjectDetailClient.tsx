"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LivePreviewDrawer from "@/components/LivePreviewDrawer";
import ContactModal from "@/components/ContactModal";
import ProjectVisual from "@/components/ProjectVisual";
import { Project } from "@/data/projects";

interface ProjectDetailClientProps {
  project: Project;
  nextProject: Project;
}

export default function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-void text-paper relative flex flex-col">
        {/* Subtle 12-column architectural vertical grid */}
        <div className="fixed inset-0 arch-grid pointer-events-none opacity-80 z-0" />

        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        <main className="flex-1 relative z-10 pt-10 sm:pt-12 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 label-mono text-[10px] text-muted mb-10"
            >
              <Link href="/" className="hover:text-paper transition-colors">
                Home
              </Link>
              <span className="text-white/25">/</span>
              <Link href="/work" className="hover:text-paper transition-colors">
                Work
              </Link>
              <span className="text-white/25">/</span>
              <span className="text-paper">{project.title}</span>
            </nav>

            {/* 7/5 Hero Split: Headline + Structured Metadata Panel */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12 sm:mb-16">
              {/* Left 7 cols */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-line-strong bg-elevated/60 font-mono text-[10px] tracking-[0.18em] text-paper uppercase">
                    {project.category}
                  </span>
                  {project.isOurProduct && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full border border-signal/40 bg-signal/10 font-mono text-[10px] tracking-[0.18em] text-signal uppercase">
                      Our Product
                    </span>
                  )}
                </div>

                <h1 className="text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium tracking-[-0.03em] leading-[1.02] text-paper mb-5">
                  {project.title}
                </h1>

                <p className="text-base sm:text-lg text-muted font-light leading-[1.65] max-w-2xl mb-8">
                  {project.tagline}. {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-xs sm:text-sm transition-colors"
                    >
                      <span>Visit live site</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line-strong bg-elevated/60 hover:border-signal/60 text-paper font-medium text-xs sm:text-sm transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-signal" />
                    <span>Interactive preview</span>
                  </button>
                </div>
              </div>

              {/* Right 5 cols: Bordered <dl> Metadata Card */}
              <div className="lg:col-span-5">
                <dl className="rounded-2xl border border-line bg-elevated/40 backdrop-blur-md divide-y divide-line overflow-hidden">
                  <div className="grid grid-cols-2 divide-x divide-line">
                    <div className="p-5">
                      <dt className="label-mono text-[9px] text-muted mb-1.5">
                        {project.isOurProduct ? "Owned By" : "Client"}
                      </dt>
                      <dd className="text-xs sm:text-sm font-medium text-paper leading-snug">
                        {project.clientName}
                      </dd>
                    </div>
                    <div className="p-5">
                      <dt className="label-mono text-[9px] text-muted mb-1.5">
                        Year
                      </dt>
                      <dd className="text-xs sm:text-sm font-medium text-paper">
                        {project.year}
                      </dd>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 divide-x divide-line">
                    <div className="p-5">
                      <dt className="label-mono text-[9px] text-muted mb-1.5">
                        Sector
                      </dt>
                      <dd className="text-xs sm:text-sm font-medium text-paper leading-snug">
                        {project.sector}
                      </dd>
                    </div>
                    <div className="p-5">
                      <dt className="label-mono text-[9px] text-muted mb-1.5">
                        Scope
                      </dt>
                      <dd className="text-xs sm:text-sm font-medium text-paper leading-snug">
                        {project.scope}
                      </dd>
                    </div>
                  </div>

                  <div className="p-5">
                    <dt className="label-mono text-[9px] text-muted mb-3">
                      What We Did
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.whatWeDid.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-line text-[11px] text-paper/85"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div className="p-5">
                    <dt className="label-mono text-[9px] text-muted mb-3">
                      Built With
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.builtWith.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-signal/30 bg-signal/5 font-mono text-[10px] tracking-[0.06em] text-paper/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Full-width Hero Showcase Media */}
            <section className="mb-16 sm:mb-24">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-line bg-elevated">
                <ProjectVisual project={project} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-line bg-elevated/40 p-4 flex items-center justify-between"
                  >
                    <div>
                      <span className="label-mono text-[9px] text-muted block mb-1">
                        {m.label}
                      </span>
                      <span className="text-xs text-muted/80 font-light">
                        {m.detail}
                      </span>
                    </div>
                    <span className="text-lg font-medium text-paper tracking-[-0.02em]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 7/5 Narrative + Sticky Deliverables Sidebar */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20 sm:mb-28">
              <div className="lg:col-span-7 space-y-12">
                <article>
                  <p className="label-mono text-[10px] text-signal mb-3">
                    01 — Context
                  </p>
                  <h2 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-medium tracking-[-0.02em] text-paper mb-4">
                    The challenge
                  </h2>
                  <p className="text-[0.95rem] sm:text-base text-muted font-light leading-[1.75]">
                    {project.challenge}
                  </p>
                </article>

                <article className="pt-10 border-t border-line">
                  <p className="label-mono text-[10px] text-signal mb-3">
                    02 — Engineering
                  </p>
                  <h2 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-medium tracking-[-0.02em] text-paper mb-4">
                    Our approach
                  </h2>
                  <p className="text-[0.95rem] sm:text-base text-muted font-light leading-[1.75]">
                    {project.approach}
                  </p>
                </article>

                <article className="pt-10 border-t border-line">
                  <p className="label-mono text-[10px] text-signal mb-3">
                    03 — Result
                  </p>
                  <h2 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-medium tracking-[-0.02em] text-paper mb-4">
                    The outcome
                  </h2>
                  <p className="text-[0.95rem] sm:text-base text-muted font-light leading-[1.75]">
                    {project.outcome}
                  </p>
                </article>
              </div>

              {/* Sticky WHAT SHIPPED card */}
              <aside className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="rounded-2xl border border-line-strong bg-elevated/60 backdrop-blur-md p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 label-mono text-signal mb-6">
                    <span className="w-1.5 h-1.5 bg-signal inline-block" />
                    <span>What Shipped</span>
                  </div>

                  <ul className="space-y-4">
                    {project.whatShipped.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-3.5 text-sm text-paper/90 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full border border-signal/50 bg-signal/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-signal" />
                        </span>
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-line flex flex-col gap-3">
                    <span className="label-mono text-[9px] text-muted">
                      Location: {project.location}
                    </span>
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-line hover:border-signal/50 bg-void/60 text-xs font-mono text-paper transition-colors"
                      >
                        <span>Open live deployment</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-signal" />
                      </a>
                    )}
                  </div>
                </div>
              </aside>
            </section>

            {/* Conversion CTA Band */}
            <section className="mb-20 rounded-3xl border border-line bg-elevated/50 p-8 sm:p-12 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full signal-radial-glow" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <span className="label-mono text-signal block mb-3">
                    Want something like this?
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-paper mb-2">
                    Let&apos;s build yours next.
                  </h2>
                  <p className="text-muted text-sm sm:text-base font-light">
                    Run a quick scope estimate or start a direct conversation
                    with our team.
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

            {/* Next Project Navigation */}
            <section className="pt-10 border-t border-line">
              <div className="flex items-center justify-between mb-6">
                <span className="label-mono text-[10px] text-muted">
                  Next Project
                </span>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 label-mono text-[10px] text-paper hover:text-signal transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Work</span>
                </Link>
              </div>

              <Link
                href={`/work/${nextProject.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl border border-line bg-elevated/40 hover:border-signal/50 p-4 sm:p-5 transition-all"
              >
                <div className="md:col-span-4 relative aspect-[16/10] rounded-xl overflow-hidden bg-void border border-line">
                  <ProjectVisual project={nextProject} compact />
                </div>
                <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase mb-2">
                      {nextProject.category} · {nextProject.year}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-paper group-hover:text-signal transition-colors mb-1.5">
                      {nextProject.title}
                    </h3>
                    <p className="text-sm text-muted font-light line-clamp-2 max-w-xl">
                      {nextProject.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-paper group-hover:text-signal shrink-0 transition-colors">
                    <span>View case study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </section>
          </div>
        </main>

        <Footer />

        <LivePreviewDrawer
          project={previewOpen ? project : null}
          onClose={() => setPreviewOpen(false)}
        />
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          preselectedService={project.title}
        />
      </div>
    </SmoothScroll>
  );
}
