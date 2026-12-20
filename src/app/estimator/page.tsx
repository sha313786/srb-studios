"use client";

import { useState } from "react";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import Estimator from "@/components/Estimator";
import AIProjectArchitect from "@/components/AIProjectArchitect";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import AmbientLights from "@/components/AmbientLights";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";

export default function EstimatorPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [estimateSummary, setEstimateSummary] = useState<{
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  } | null>(null);

  const handleBookWithEstimate = (details: {
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  }) => {
    setEstimateSummary(details);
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
        <Estimator onBookWithEstimate={handleBookWithEstimate} />
        
        {/* Gemini 4 AI Architectural Solution Scoper */}
        <AIProjectArchitect
          onOpenContact={(msg, tier) => {
            if (tier) {
              setEstimateSummary({
                tierName: tier,
                totalAmount: "Tailored Spec",
                estimatedDays: 14,
                addons: ["Gemini 4 Synthesized Architecture"],
              });
            }
            setIsContactOpen(true);
          }}
        />
      </main>

      <Footer />
      <FloatingConsultationDock onOpenContact={() => setIsContactOpen(true)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        estimateSummary={estimateSummary}
      />
    </SmoothScroll>
  );
}
