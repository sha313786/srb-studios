"use client";

import { useState } from "react";
import { MessageSquare, Mail, Copy, Check, Send, Phone, MapPin, Sparkles } from "lucide-react";
import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbientLights from "@/components/AmbientLights";
import DynamicCursor from "@/components/DynamicCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveNeuralCanvas from "@/components/InteractiveNeuralCanvas";
import FloatingConsultationDock from "@/components/FloatingConsultationDock";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("Landing Page");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("srbstudiosofficial@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello SRB Studio!\n\nName: ${name || "Client"}\nContact: ${contact || "Not provided"}\nProject: ${service}\n\nBrief: ${message || "I would like to start a project."}`
    );
    window.open(`https://wa.me/917559084152?text=${text}`, "_blank");
    setSubmitted(true);
  };

  const handleMailSubmit = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${service} - ${name || "Client"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nService: ${service}\n\nBrief:\n${message}`
    );
    window.location.href = `mailto:srbstudiosofficial@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <SmoothScroll>
      <DynamicCursor />
      <ScrollProgressBar />
      <InteractiveNeuralCanvas />
      <AmbientLights />
      <TopBanner />
      <Navbar />

      <main className="flex-1 relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DIRECT INQUIRIES // CALENDAR OPEN</span>
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight mb-4">
              Let&apos;s Build Together
            </h1>
            <p className="text-neutral-400 text-sm sm:text-base max-w-lg mx-auto">
              Tell us about your project goals. We analyze your requirements and respond within 2–4 hours during business days.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Direct Connect Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-obsidian-900 border border-white/10 space-y-4">
                <span className="text-gold font-mono text-xs uppercase tracking-wider block">
                  Studio Contacts
                </span>

                <div className="space-y-4 text-xs font-mono">
                  <a
                    href="https://wa.me/917559084152"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="text-neutral-400 text-[10px]">WhatsApp Hotline</div>
                      <div className="font-bold">+91 7559084152</div>
                    </div>
                  </a>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3 truncate">
                      <Mail className="w-4 h-4 text-gold shrink-0" />
                      <div className="truncate">
                        <div className="text-neutral-400 text-[10px]">Official Email</div>
                        <div className="text-white truncate">srbstudiosofficial@gmail.com</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-gold hover:text-black transition-colors"
                      title="Copy email"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-300" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-obsidian-900 border border-white/10 space-y-3">
                <span className="text-gold font-mono text-xs uppercase tracking-wider block">
                  Guarantees
                </span>
                <ul className="space-y-2 text-xs text-neutral-300 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="text-gold">✓</span> Fixed price quotation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gold">✓</span> 100% code repository ownership
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gold">✓</span> Sub-0.4s Lighthouse speed SLA
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gold">✓</span> 14–30 days post-launch support
                  </li>
                </ul>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7 p-8 rounded-3xl bg-obsidian-900 border border-gold/30 shadow-2xl backdrop-blur-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    Inquiry Initiated!
                  </h3>
                  <p className="text-neutral-400 text-sm max-w-sm mx-auto">
                    We will review your brief and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-gold text-obsidian-950 font-heading font-bold text-xs uppercase"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">
                      WhatsApp Number / Email
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98765 43210 or name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">
                      Target Project Category
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
                    >
                      <option value="Landing Page">High-Converting Landing Page (From ₹12,499 / $149)</option>
                      <option value="Marketing Website">Corporate Marketing Site (From ₹24,999 / $299)</option>
                      <option value="Full-Stack Web App">Full-Stack Web App / SaaS (From ₹48,000 / $575)</option>
                      <option value="Custom Project">Other Custom Engineering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">
                      Project Goals &amp; Specific Features
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe what you want to build, timeline, or reference websites..."
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/15"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleMailSubmit}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold via-gold-soft to-gold hover:brightness-110 text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-gold/20"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingConsultationDock />
    </SmoothScroll>
  );
}
