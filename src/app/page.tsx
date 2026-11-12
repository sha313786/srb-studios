"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Layers, Cpu, Award } from "lucide-react";
import SmoothScroll from "@/components/SmoothScroll";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import BentoGridShowcase from "@/components/BentoGridShowcase";
import ClientConversionAudit from "@/components/ClientConversionAudit";
import AgencyComparisonMatrix from "@/components/AgencyComparisonMatrix";
import ClientTestimonials from "@/components/ClientTestimonials";
import ClientGuarantees from "@/components/ClientGuarantees";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import LivePreviewDrawer from "@/components/LivePreviewDrawer";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AmbientLights from "@/components/AmbientLights";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";
import { Project } from "@/data/projects";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Landing Page");
  const [estimateSummary, setEstimateSummary] = useState<{
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  } | null>(null);

  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const handleOpenContact = (service?: string) => {
    if (service) setSelectedService(service);
    setIsContactOpen(true);
  };

  const handleBookWithEstimate = (details: {
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  }) => {
    setEstimateSummary(details);
    setSelectedService(details.tierName);
    setIsContactOpen(true);
  };

  return (
    <SmoothScroll>
      {/* Dynamic Magnetic Cursor Physics */}
      <DynamicCursor />

      {/* Top Gold Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Interactive 3D Neural Constellation Network (Follows mouse) */}
      <InteractiveNeuralCanvas />

      {/* Ambient Breathing Background Lights */}
      <AmbientLights />

      {/* Top Status & Motto Header */}
      <TopBanner />

      {/* Floating Island Dock Navbar */}
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1 relative z-10">
        {/* Sleek Tech Hero Section with Interactive CLI Terminal & 3D Mockups */}
        <Hero onOpenContact={handleOpenContact} />

        {/* High-Velocity Agency Motion Ticker */}
        <MarqueeTicker />

        {/* Linear & Vercel Style Bento Grid Systems with 3D Tilt */}
        <div className="relative">
          <BentoGridShowcase onOpenPreview={(project) => setPreviewProject(project)} />

          <div className="max-w-7xl mx-auto px-4 pb-16 flex justify-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-gold/50 text-neutral-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all shadow-xl hover:shadow-gold/10"
            >
              <span>Explore All Case Studies &amp; Blueprints</span>
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>

        {/* Interactive Business Impact & Revenue Recovery Audit */}
        <ClientConversionAudit onOpenContact={handleOpenContact} />

        {/* Definitive Agency Comparison Matrix: Outdated Agencies vs SRB Studios */}
        <AgencyComparisonMatrix />

        {/* Verified Executive Testimonials & Trust Badges */}
        <ClientTestimonials />

        {/* Contractual Risk-Free Client Guarantees (100/100 SLA, 14-Day Sprint) */}
        <ClientGuarantees onOpenContact={handleOpenContact} />

        {/* Quick Navigation Bento Pillars */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-gold font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
                DEDICATED PLATFORMS
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
                Explore Studio Sections
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/services"
                className="group p-8 rounded-2xl bg-obsidian-900 border border-white/10 hover:border-gold/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 text-gold group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-black text-xl text-white group-hover:text-gold transition-colors mb-2">
                    Services &amp; Pricing Tiers
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    Landing pages, corporate authority platforms, and full-stack web applications with transparent upfront pricing.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-gold group-hover:translate-x-1 transition-transform">
                  <span>Explore Pricing Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                href="/estimator"
                className="group p-8 rounded-2xl bg-obsidian-900 border border-white/10 hover:border-emerald-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-black text-xl text-white group-hover:text-emerald-300 transition-colors mb-2">
                    Project Cost Estimator ⚡
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    Configure your scope, add-on features, timeline, and generate an instant quotation in INR or USD.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
                  <span>Launch Interactive Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                href="/about"
                className="group p-8 rounded-2xl bg-obsidian-900 border border-white/10 hover:border-sky-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-6 text-sky-400 group-hover:scale-110 transition-transform">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-black text-xl text-white group-hover:text-sky-300 transition-colors mb-2">
                    Architecture &amp; Process
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    How we guarantee sub-0.4s load times, 100/100 Lighthouse performance, and our 4-phase engineering sprint.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-sky-400 group-hover:translate-x-1 transition-transform">
                  <span>View Technical Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Client Guarantees & FAQ */}
        <FAQ />
      </main>

      {/* Monolithic Luxury Agency Footer */}
      <Footer />

      {/* Floating VIP Consultation Status Dock */}
      <FloatingConsultationDock onOpenContact={handleOpenContact} />

      {/* Native Consultation & Inquiries Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preselectedService={selectedService}
        estimateSummary={estimateSummary}
      />

      {/* In-Page Device Preview Drawer */}
      <LivePreviewDrawer
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </SmoothScroll>
  );
}
