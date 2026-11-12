"use client";

import { useState } from "react";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import AmbientLights from "@/components/AmbientLights";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";

export default function ServicesPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Landing Page");

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    setIsContactOpen(true);
  };

  return (
    <SmoothScroll>
      <DynamicCursor />
      <ScrollProgressBar />
      <InteractiveNeuralCanvas />
      <AmbientLights />
      <TopBanner />
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main className="flex-1 relative z-10 pt-10">
        <Services onSelectService={handleSelectService} />
        <FAQ />
      </main>

      <Footer />
      <FloatingConsultationDock onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preselectedService={selectedService}
      />
    </SmoothScroll>
  );
}
