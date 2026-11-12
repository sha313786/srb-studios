"use client";

import { useState } from "react";
import { X, ExternalLink, Smartphone, Tablet, Monitor } from "lucide-react";
import { Project } from "@/data/projects";

interface LivePreviewDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function LivePreviewDrawer({
  project,
  onClose,
}: LivePreviewDrawerProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );

  if (!project) return null;

  const deviceWidthClasses = {
    desktop: "w-full h-full",
    tablet: "w-[768px] h-[90%] mx-auto rounded-2xl shadow-2xl border-4 border-neutral-700",
    mobile: "w-[390px] h-[85%] mx-auto rounded-3xl shadow-2xl border-4 border-neutral-700",
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Drawer Header */}
      <div className="px-6 py-4 border-b border-gold/20 bg-obsidian-900/90 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-heading font-bold text-white text-sm sm:text-base">
            {project.title}
          </span>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-gold/15 text-gold text-xs font-mono">
            {project.category}
          </span>
        </div>

        {/* Device Switcher */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "desktop"
                ? "bg-gold text-obsidian-950"
                : "text-neutral-400 hover:text-white"
            }`}
            title="Desktop View"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDevice("tablet")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "tablet"
                ? "bg-gold text-obsidian-950"
                : "text-neutral-400 hover:text-white"
            }`}
            title="Tablet View (768px)"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "mobile"
                ? "bg-gold text-obsidian-950"
                : "text-neutral-400 hover:text-white"
            }`}
            title="Mobile View (390px)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-obsidian-950 text-neutral-300 text-xs font-mono transition-colors"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 p-4 flex items-center justify-center bg-black/60 overflow-hidden">
        <div className={`transition-all duration-300 overflow-hidden bg-black ${deviceWidthClasses[device]}`}>
          <iframe
            src={project.demoUrl}
            title={project.title}
            className="w-full h-full border-0 bg-white"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
          />
        </div>
      </div>
    </div>
  );
}
