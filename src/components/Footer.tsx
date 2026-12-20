"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Mail, ArrowUp, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto relative z-10 border-t border-line bg-void py-16 px-4 sm:px-6 lg:px-8 text-muted">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-line-strong bg-elevated flex items-center justify-center">
                <Image
                  src="/assets/images/logo.png"
                  alt="SRB Studio"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="font-heading font-medium text-base tracking-[0.06em] text-paper uppercase">
                SRB <span className="text-signal">Studios</span>
              </span>
            </Link>
            <p className="text-muted text-xs sm:text-sm max-w-sm leading-[1.7] font-light">
              Bespoke websites, corporate engineering portals, SaaS platforms,
              and automation tools built for clarity, speed, and full code
              ownership.
            </p>
            <div className="label-mono text-[10px] text-signal">
              Build · Innovate · Elevate
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="label-mono text-[10px] text-paper mb-5">Explore</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <Link href="/" className="hover:text-paper transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-paper transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-paper transition-colors"
                >
                  Services &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/estimator"
                  className="hover:text-paper transition-colors"
                >
                  Budget Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-paper transition-colors"
                >
                  Process &amp; Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Case Studies */}
          <div>
            <h4 className="label-mono text-[10px] text-paper mb-5">
              Case Studies
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex items-center gap-1 hover:text-signal transition-colors"
                  >
                    <span>{p.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="label-mono text-[10px] text-paper mb-5">
              Get in Touch
            </h4>
            <div className="space-y-3 text-xs font-mono">
              <a
                href="https://wa.me/917559084152"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-paper/85 hover:text-signal transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-signal" />
                <span>+91 7559084152</span>
              </a>
              <a
                href="mailto:srbstudiosofficial@gmail.com"
                className="flex items-center gap-2 text-paper/85 hover:text-signal transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-signal shrink-0" />
                <span className="truncate">srbstudiosofficial@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 pt-3">
                <a
                  href="https://instagram.com/srbstudiosofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-line hover:border-signal/60 hover:text-paper transition-colors text-[10px]"
                  title="Instagram"
                >
                  IG
                </a>
                <a
                  href="https://discord.gg/Z3x3KpT3gm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-line hover:border-signal/60 hover:text-paper transition-colors text-[10px]"
                  title="Discord"
                >
                  DIS
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="w-8 h-8 rounded-full border border-line hover:border-signal/60 flex items-center justify-center text-paper ml-auto transition-colors"
                  title="Back to Top"
                  aria-label="Back to top"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-muted">
          <div>
            © {new Date().getFullYear()} SRB Studios. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d294]" />
            <span>Available for new projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
