"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenContact?: () => void;
}

const navLinks = [
  { num: "00", label: "HOME", href: "/" },
  { num: "01", label: "WORK", href: "/work" },
  { num: "02", label: "SERVICES", href: "/services" },
  { num: "03", label: "ESTIMATE", href: "/estimator" },
  { num: "04", label: "PROCESS", href: "/about" },
  { num: "05", label: "CONTACT", href: "/contact" },
];

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 90);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-void/85 backdrop-blur-xl border-line"
            : "bg-void/50 backdrop-blur-md border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Logo Mark */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-line-strong bg-elevated flex items-center justify-center group-hover:border-signal/60 transition-colors">
              <Image
                src="/assets/images/logo.png"
                alt="SRB Studio"
                width={26}
                height={26}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading font-medium text-sm tracking-[0.06em] text-paper uppercase">
              SRB <span className="text-signal">Studios</span>
            </span>
          </Link>

          {/* Desktop Pill Navigation — SRB Studios original geometry */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-1 rounded-full border border-line bg-elevated/70 px-2 py-1.5 backdrop-blur-md transition-all duration-300 ${
              scrolled
                ? "opacity-0 pointer-events-none -translate-y-1 scale-95 absolute left-1/2 -translate-x-1/2"
                : "opacity-100 translate-y-0 scale-100"
            }`}
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const labelText =
                link.label.charAt(0) + link.label.slice(1).toLowerCase();
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                    active
                      ? "bg-signal text-void"
                      : "text-muted hover:text-paper hover:bg-white/[0.05]"
                  }`}
                >
                  {labelText}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-3 shrink-0">
            {onOpenContact ? (
              <button
                type="button"
                onClick={onOpenContact}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-xs tracking-wide transition-all active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-xs tracking-wide transition-all active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Menu trigger — always visible on mobile, appears on scroll on desktop */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Open menu"
              className={`w-10 h-10 rounded-full border border-line-strong bg-elevated/80 flex items-center justify-center text-paper hover:border-signal/60 hover:text-signal transition-all ${
                scrolled ? "flex" : "lg:hidden flex"
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Hairline coral scroll-progress bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full bg-signal origin-left"
        />
      </header>

      {/* Full-screen Architectural Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="arch-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-void/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
              <span className="label-mono text-muted">SRB Studios — Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full border border-line-strong bg-elevated flex items-center justify-center text-paper hover:border-signal hover:text-signal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="max-w-7xl mx-auto w-full flex flex-col gap-3 sm:gap-5 my-auto">
              {navLinks.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-2.5 border-b border-line"
                    >
                      <span
                        className={`text-3xl sm:text-6xl font-medium tracking-[-0.03em] transition-colors ${
                          active
                            ? "text-signal"
                            : "text-paper group-hover:text-signal"
                        }`}
                      >
                        {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                      </span>
                      <span className="font-mono text-xs text-muted group-hover:text-signal transition-colors">
                        →
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-line">
              <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-muted">
                <a
                  href="mailto:srbstudiosofficial@gmail.com"
                  className="hover:text-paper transition-colors"
                >
                  srbstudiosofficial@gmail.com
                </a>
                <a
                  href="https://wa.me/917559084152"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-signal transition-colors"
                >
                  +91 7559084152
                </a>
              </div>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-signal hover:bg-signal-lit text-void font-medium text-xs tracking-wide transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
