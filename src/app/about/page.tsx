"use client";

import { useState } from "react";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import PerformanceSpeedometer from "@/components/PerformanceSpeedometer";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import AmbientLights from "@/components/AmbientLights";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";
import ContactModal from "@/components/ContactModal";

export default function AboutPage() {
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
        <PerformanceSpeedometer />
        <Process />
        <FAQ />
      </main>

      <Footer />
      <FloatingConsultationDock onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preselectedService="Corporate Platform"
      />
    </SmoothScroll>
  );
}
