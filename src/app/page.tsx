"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Zap, ArrowUpRight, ShieldCheck } from "lucide-react";
import SmoothScroll from "@/components/SmoothScroll";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import ClientConversionAudit from "@/components/ClientConversionAudit";
import AgencyComparisonMatrix from "@/components/AgencyComparisonMatrix";
import ClientGuarantees from "@/components/ClientGuarantees";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import AmbientLights from "@/components/AmbientLights";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";
import Card3DTilt from "@/components/Card3DTilt";
import BentoCard from "@/components/BentoCard";
import { projects } from "@/data/projects";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Corporate Platform");

  const handleOpenContact = (service?: string) => {
    if (service) setSelectedService(service);
    setIsContactOpen(true);
  };

  const flagshipAlHashimi = projects.find((p) => p.id === "alhashimi")!;
  const flagshipKachoras = projects.find((p) => p.id === "kachoras")!;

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

        {/* Flagship Production Preview Teaser (Curated Highlight with Direct Link to /work) */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>FLAGSHIP PREVIEW // CLIENT CASE STUDIES</span>
                </div>
                <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                  Engineered For Market <span className="text-gradient-gold">Authority.</span>
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold/50 text-white font-mono text-xs uppercase tracking-wider transition-all self-start md:self-auto hover:bg-gold/10"
              >
                <span>View All Production Systems</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold" />
              </Link>
            </div>

            {/* 2 Flagship Spotlight Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Al Hashimi LLC */}
              <Card3DTilt intensity={6}>
                <BentoCard className="h-full min-h-[380px]" glowColor="rgba(56, 189, 248, 0.25)">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider">
                      DUBAI DEWA 1ST PLACE GOLD
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold font-mono text-xs font-bold">
                      0.38s LCP
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-2xl text-white group-hover:text-sky-300 transition-colors mb-2">
                    {flagshipAlHashimi.title}
                  </h3>
                  <p className="text-neutral-300 text-sm font-light mb-6 line-clamp-2">
                    {flagshipAlHashimi.description}
                  </p>

                  <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden bg-black/90 border border-white/10 mb-6 group-hover:border-sky-400/50 transition-colors">
                    <Image
                      src={flagshipAlHashimi.image}
                      alt={flagshipAlHashimi.title}
                      fill
                      className="object-cover object-top opacity-90 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-xs font-mono text-neutral-300">
                      DEWA Substation Calculator • 80+ Directory
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-xs font-mono text-neutral-400">Est. 1988 • Dubai, UAE</span>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-white font-semibold transition-colors"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </BentoCard>
              </Card3DTilt>

              {/* kachoras.com */}
              <Card3DTilt intensity={6}>
                <BentoCard className="h-full min-h-[380px]" glowColor="rgba(212, 175, 55, 0.25)">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-gold font-bold uppercase tracking-wider">
                      DUBAI MUNICIPALITY G+1 APPROVED
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold">
                      100/100 Perf
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-2xl text-white group-hover:text-gold transition-colors mb-2">
                    {flagshipKachoras.title}
                  </h3>
                  <p className="text-neutral-300 text-sm font-light mb-6 line-clamp-2">
                    {flagshipKachoras.description}
                  </p>

                  <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden bg-black/90 border border-white/10 mb-6 group-hover:border-gold/50 transition-colors">
                    <Image
                      src={flagshipKachoras.image}
                      alt={flagshipKachoras.title}
                      fill
                      className="object-cover object-top opacity-90 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-xs font-mono text-neutral-300">
                      License #578964 • Architectural Portfolios
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-xs font-mono text-neutral-400">Civil &amp; MEP Engineering</span>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-gold hover:text-white font-semibold transition-colors"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </BentoCard>
              </Card3DTilt>
            </div>
          </div>
        </section>

        {/* Interactive Business Impact & Revenue Recovery Audit (Exclusive to Home) */}
        <ClientConversionAudit onOpenContact={handleOpenContact} />

        {/* Definitive Agency Comparison Matrix: Outdated Agencies vs SRB Studios (Exclusive to Home) */}
        <AgencyComparisonMatrix />

        {/* Contractual Risk-Free Client Guarantees (100/100 SLA, 14-Day Sprint) */}
        <ClientGuarantees onOpenContact={handleOpenContact} />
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
      />
    </SmoothScroll>
  );
}
