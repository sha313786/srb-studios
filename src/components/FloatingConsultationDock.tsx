"use client";

import { MessageSquare, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface FloatingConsultationDockProps {
  onOpenContact?: () => void;
}

export default function FloatingConsultationDock({ onOpenContact }: FloatingConsultationDockProps) {
  return (
    <aside aria-label="Quick Contact Dock" className="fixed bottom-6 right-6 z-40 hidden sm:block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
        className="flex items-center gap-3 p-2.5 pr-4 rounded-full bg-obsidian-950/90 border border-gold/40 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl group cursor-pointer"
        onClick={() => {
          if (onOpenContact) onOpenContact();
        }}
      >
        <div className="relative w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <MessageSquare className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
        </div>

        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-semibold leading-none">
            <span>ARCHITECT ONLINE</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-300 font-normal">REPLY &lt; 5 MINS</span>
          </div>
          <span className="text-xs font-heading font-bold text-white group-hover:text-gold transition-colors mt-1">
            Book 15-Min Free Discovery
          </span>
        </div>

        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-gold group-hover:translate-x-0.5 transition-transform ml-1">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </motion.div>
    </aside>
  );
}
