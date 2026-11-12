"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, ArrowRight, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Estimator ⚡", href: "/estimator" },
    { label: "Architecture", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl border transition-all duration-300 px-4 sm:px-6 py-3 flex items-center justify-between ${
          scrolled
            ? "bg-obsidian-900/90 border-gold/30 shadow-2xl backdrop-blur-xl"
            : "bg-obsidian-900/60 border-white/10 backdrop-blur-md"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-gold/30 bg-black/40 flex items-center justify-center group-hover:border-gold transition-colors">
            <Image
              src="/assets/images/logo.png"
              alt="SRB Studio"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base tracking-wide text-white group-hover:text-gold transition-colors">
              SRB <span className="text-gold">STUDIO</span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono">
              Web Engineering
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-black/40 border border-white/10 rounded-full px-4 py-1.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1 text-sm font-medium rounded-full transition-all ${
                  isActive
                    ? "bg-gold text-obsidian-950 font-bold shadow-sm"
                    : "text-neutral-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* WhatsApp Direct Link */}
          <a
            href="https://wa.me/917559084152?text=Hello%20SRB%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20new%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all"
            title="Chat on WhatsApp (+91 7559084152)"
            aria-label="WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-obsidian-950 font-heading font-bold text-xs uppercase tracking-wider hover:bg-gold-soft hover:shadow-lg hover:shadow-gold/20 transition-all active:scale-95"
          >
            <span>Start Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-obsidian-900 border border-gold/30 rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-gold text-obsidian-950 font-bold"
                    : "text-neutral-200 hover:text-gold hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <a
                href="https://wa.me/917559084152"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp: +91 7559084152
              </a>
              <a
                href="https://instagram.com/srbstudiosofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-neutral-400 hover:text-gold"
              >
                @srbstudiosofficial
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
