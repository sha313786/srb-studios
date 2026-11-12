"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto border-t border-gold/15 bg-obsidian-950 py-16 px-4 sm:px-6 lg:px-8 text-neutral-400">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-gold/30 bg-black/60 flex items-center justify-center">
                <Image
                  src="/assets/images/logo.png"
                  alt="SRB Studio"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="font-heading font-black text-xl tracking-wide text-white">
                SRB <span className="text-gold">STUDIO</span>
              </span>
            </div>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Bespoke digital architecture, full-stack applications, and automation tools engineered for high conversion, sub-second speeds, and zero bloat.
            </p>
            <div className="text-[11px] font-mono text-gold/80 tracking-widest uppercase">
              BUILD • INNOVATE • ELEVATE
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#portfolio" className="hover:text-gold transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-gold transition-colors">
                  Services &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="#estimator" className="hover:text-gold transition-colors">
                  Project Estimator ⚡
                </Link>
              </li>
              <li>
                <Link href="#performance" className="hover:text-gold transition-colors">
                  Speed Benchmarks
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-gold transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Production Projects */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-bold mb-4">
              Featured Platforms
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://denbooks.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  DenBooks 360 ERP ↗
                </a>
              </li>
              <li>
                <a
                  href="https://alhashimillc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Al Hashimi LLC DEWA ↗
                </a>
              </li>
              <li>
                <a
                  href="https://digital-den-gamma.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Digital Den 360 ↗
                </a>
              </li>
              <li>
                <a
                  href="https://srb-nexus-eyaj.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  SRB NEXUS Platform ↗
                </a>
              </li>
              <li>
                <a
                  href="https://kachoras.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  kachoras.com ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-bold mb-4">
              Connect With Us
            </h4>
            <div className="space-y-3 text-xs">
              <a
                href="https://wa.me/917559084152"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-mono"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>+91 7559084152</span>
              </a>
              <a
                href="mailto:srbstudiosofficial@gmail.com"
                className="flex items-center gap-2 text-gold hover:text-gold-soft font-mono"
              >
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">srbstudiosofficial@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://instagram.com/srbstudiosofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-gold hover:text-obsidian-950 transition-colors text-xs font-mono"
                  title="Instagram"
                >
                  IG
                </a>
                <a
                  href="https://discord.gg/Z3x3KpT3gm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-gold hover:text-obsidian-950 transition-colors text-xs font-mono"
                  title="Discord"
                >
                  DIS
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 ml-auto"
                  title="Back to Top"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()} SRB Studio. Handcrafted with Next.js &amp; Tailwind.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-neutral-400">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
