"use client";

import { useState, useEffect } from "react";
import { X, MessageSquare, Mail, Copy, Check, Send } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  estimateSummary?: {
    tierName: string;
    totalAmount: string;
    estimatedDays: number;
    addons: string[];
  } | null;
  customMessage?: string;
}

export default function ContactModal({
  isOpen,
  onClose,
  preselectedService,
  estimateSummary,
  customMessage,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(preselectedService || "Landing Page");
  const [message, setMessage] = useState(customMessage || "");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (customMessage) {
      setMessage(customMessage);
    }
  }, [customMessage]);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (estimateSummary) {
      setService(estimateSummary.tierName);
      const addonText =
        estimateSummary.addons.length > 0
          ? ` Add-ons: ${estimateSummary.addons.join(", ")}.`
          : "";
      setMessage(
        `Hi SRB Studio, I configured an estimate on your site: ${estimateSummary.tierName} (${estimateSummary.totalAmount}, ~${estimateSummary.estimatedDays} days).${addonText}`
      );
    }
  }, [estimateSummary]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("srbstudiosofficial@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello SRB Studio!\n\nName: ${name || "Client"}\nContact: ${contact || "Not provided"}\nProject Type: ${service}\n\nDetails: ${message || "I would like to discuss a new web project."}`
    );
    window.open(`https://wa.me/917559084152?text=${text}`, "_blank");
    setSubmitted(true);
  };

  const handleMailSubmit = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${service} - ${name || "New Client"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nContact: ${contact}\nService: ${service}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:srbstudiosofficial@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl bg-obsidian-900 border border-gold/30 p-6 sm:p-8 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <span className="text-gold font-mono text-xs uppercase tracking-widest block mb-1">
            Let&apos;s Build Together
          </span>
          <h3 className="font-heading font-black text-2xl text-white">
            Start Your Project
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Fill in your project brief or reach us directly via WhatsApp / Email.
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-lg text-white">
              Message Initiated!
            </h4>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-xs mx-auto">
              We usually respond within 2 to 4 hours during business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-gold text-obsidian-950 font-heading font-bold text-xs uppercase"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1">
                WhatsApp Number / Email
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98765 43210 or name@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1">
                Project Category
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors"
              >
                <option value="Landing Page">Landing Page (From ₹12,499 / $149)</option>
                <option value="Marketing Website">Marketing Website (From ₹24,999 / $299)</option>
                <option value="Full-Stack Web App">Full-Stack Web App / SaaS (From ₹48,000 / $575)</option>
                <option value="Custom Project">Other / Custom Requirement</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1">
                Project Brief or Specific Features
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you want to achieve, timeline, or reference websites..."
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleMailSubmit}
                className="w-full py-3 px-4 rounded-xl bg-gold hover:bg-gold-soft text-obsidian-950 font-heading font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono">Direct Email:</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 text-gold hover:underline font-mono"
              >
                <span>srbstudiosofficial@gmail.com</span>
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
