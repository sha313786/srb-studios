"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Play, Award } from "lucide-react";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import BentoGridShowcase from "@/components/BentoGridShowcase";
import LivePreviewDrawer from "@/components/LivePreviewDrawer";
import Footer from "@/components/Footer";
import AmbientLights from "@/components/AmbientLights";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";
import ContactModal from "@/components/ContactModal";
import TextScramble from "@/components/TextScramble";
import { Project } from "@/data/projects";

export default function WorkPage() {
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <SmoothScroll>
      <DynamicCursor />
      <ScrollProgressBar />
      <InteractiveNeuralCanvas />
      <AmbientLights />
      <TopBanner />
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main className="flex-1 relative z-10 pt-10">
        {/* Dedicated Page Hero */}
        <section className="pt-12 pb-8 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-4">
            <Award className="w-3.5 h-3.5 text-gold" />
            <TextScramble text="PRODUCTION_DOSSIER // PROVEN_IMPACT" />
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight leading-tight mb-6">
            Flagship Production Systems &amp; <span className="text-gradient-gold">Client Case Studies.</span>
          </h1>
          <p className="text-neutral-300 text-sm sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            From Dubai government contractors to high-throughput financial ERPs, explore the production architectures engineered by SRB Studios.
          </p>
        </section>

        {/* The Bento Grid Showcase with 3D Tilt */}
        <BentoGridShowcase onOpenPreview={(p) => setPreviewProject(p)} />

        {/* Conversion CTA Footer Banner */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-gold/15 via-obsidian-900 to-gold/10 border border-gold/40 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div>
              <span className="text-xs font-mono text-gold uppercase tracking-widest font-semibold block mb-2">
                HAVE A BESPOKE PROJECT IN MIND?
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight mb-2">
                Let&apos;s Build Your Next Flagship Platform.
              </h2>
              <p className="text-neutral-300 text-sm font-light">
                Fixed-price sprint scopes, guaranteed sub-0.4s performance, and 100% full IP ownership.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gold text-obsidian-950 font-heading font-extrabold text-sm uppercase tracking-wider hover:brightness-110 shadow-lg transition-all shrink-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingConsultationDock onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preselectedService="Corporate Platform"
      />

      <LivePreviewDrawer
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </SmoothScroll>
  );
}
