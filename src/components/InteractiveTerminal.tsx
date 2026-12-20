"use client";

import { useState } from "react";
import { Terminal, Zap, Code2, FolderGit2, DollarSign, PhoneCall, RefreshCw, Sparkles } from "lucide-react";

export default function InteractiveTerminal() {
  const [lines, setLines] = useState<string[]>([
    "INITIALIZING SRB_ENGINE v2.4 ...",
    "LATENCY: 14ms [GLOBAL EDGE CDN]",
    "SYSTEM HEALTH: 100/100 ALL CORE WEB VITALS PASS",
    "GEMINI 4 ENGINE: ONLINE (Try 'architect <idea>' or click 'ai architect')",
  ]);

  const [inputVal, setInputVal] = useState("");

  const commands: Record<string, string> = {
    help: "Available: speed, stack, projects, quote, contact, architect <idea>, clear",
    speed: "LCP: 0.38s | CLS: 0.00 | FID: 12ms [100% Core Web Vitals Pass Guaranteed]",
    stack: "Next.js 16 • React 19 • TypeScript • Tailwind CSS • Fastify Microservices • PostgreSQL",
    projects: "Flagship 01: Al Hashimi (DEWA 1st Place) | Flagship 02: kachoras.com (Dubai G+1) | Flagship 03: DenBooks ERP",
    quote: "Transparent Sprints: Landing Page ₹14,999 ($179) | Corporate Platform ₹29,999 ($349) | Full-Stack App ₹54,000 ($649)",
    contact: "Direct Principal Architect WhatsApp: +91 7559084152 | Email: srbstudiosofficial@gmail.com",
    hire: "Q4 2026 Production Sprint Slots Open. Click 'Start Your Project' or WhatsApp +91 7559084152 for same-day kickoff.",
    ai: "Powered by Gemini 4 Hydrogen. Type: 'architect <your project idea>' to synthesize full technical specs.",
    architect: "Specify your project requirements, e.g.: 'architect luxury fintech app' or click 'ai architect' below.",
  };

  const executeCmd = async (cmdText: string) => {
    const raw = cmdText.trim();
    const cmd = raw.toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines(["SRB TERMINAL BUFFER RESET"]);
      setInputVal("");
      return;
    }

    if (cmd.startsWith("ai ") || cmd.startsWith("architect ")) {
      const query = raw.replace(/^(ai|architect)\s+/i, "");
      setLines((prev) => [...prev.slice(-6), `$ ${raw}`, `> [GEMINI 4] Synthesizing architecture blueprint for: "${query}"...`]);
      setInputVal("");
      try {
        const res = await fetch("/api/gemini/architect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: query }),
        });
        const data = await res.json();
        setLines((prev) => [
          ...prev.slice(-5),
          `> [BLUEPRINT] ${data.projectTitle}`,
          `> Recommended: ${data.recommendedTier} (${data.recommendedInvestment.inr} / ${data.recommendedInvestment.usd} - ${data.recommendedInvestment.timeline})`,
          `> Performance: ${data.performanceBenchmarks.targetLCP} | ${data.performanceBenchmarks.expectedConversionUplift}`,
          `> Core Stack: ${data.systemArchitecture.frontend.slice(0, 2).join(", ")} + ${data.systemArchitecture.backend.slice(0, 1).join(", ")}`,
        ]);
      } catch (err) {
        setLines((prev) => [...prev.slice(-6), `> [GEMINI 4] Error generating blueprint.`]);
      }
      return;
    }

    const response = commands[cmd] || `command not found: '${cmd}'. Type 'help' or click quick chips below.`;
    setLines((prev) => [...prev.slice(-6), `$ ${cmd}`, `> ${response}`]);
    setInputVal("");
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    executeCmd(inputVal);
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl bg-black/90 border border-gold/30 shadow-[0_0_40px_rgba(212,175,55,0.2)] overflow-hidden font-mono text-xs backdrop-blur-xl">
      {/* Window Title Bar */}
      <div className="px-4 py-2.5 bg-obsidian-900 border-b border-white/10 flex items-center justify-between text-neutral-400">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 text-[10px] text-neutral-400">srb-studio@edge-v2.4 ~ %</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-400 font-bold">14ms GLOBAL EDGE</span>
        </div>
      </div>

      {/* Terminal Screen Body */}
      <div className="p-4 space-y-1.5 max-h-48 overflow-y-auto text-left">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`${
              line.startsWith("$")
                ? "text-gold font-bold"
                : line.startsWith(">")
                ? "text-neutral-200"
                : "text-neutral-400"
            } leading-relaxed`}
          >
            {line}
          </div>
        ))}

        {/* Input prompt */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 pt-1">
          <span className="text-gold">$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'speed', 'stack', 'quote' or click chips..."
            className="w-full bg-transparent border-0 text-white placeholder-neutral-600 focus:outline-none focus:ring-0 text-xs"
          />
        </form>
      </div>

      {/* Quick Interactive Command Chips */}
      <div className="px-3 py-2 bg-obsidian-950 border-t border-white/5 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] text-neutral-500 uppercase tracking-wider mr-1">Quick:</span>
        <button
          type="button"
          onClick={() => executeCmd("architect Dubai DEWA Portal")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gold/15 hover:bg-gold/30 text-gold text-[11px] font-bold transition-colors"
        >
          <Sparkles className="w-3 h-3 text-gold" />
          <span>ai architect</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("speed")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-gold/20 hover:text-gold text-neutral-300 text-[11px] transition-colors"
        >
          <Zap className="w-3 h-3 text-gold" />
          <span>speed</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("stack")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-sky-500/20 hover:text-sky-300 text-neutral-300 text-[11px] transition-colors"
        >
          <Code2 className="w-3 h-3 text-sky-400" />
          <span>stack</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("projects")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300 text-neutral-300 text-[11px] transition-colors"
        >
          <FolderGit2 className="w-3 h-3 text-emerald-400" />
          <span>projects</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("quote")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-amber-500/20 hover:text-amber-300 text-neutral-300 text-[11px] transition-colors"
        >
          <DollarSign className="w-3 h-3 text-amber-400" />
          <span>quote</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("contact")}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-300 text-neutral-300 text-[11px] transition-colors"
        >
          <PhoneCall className="w-3 h-3 text-emerald-400" />
          <span>contact</span>
        </button>
        <button
          type="button"
          onClick={() => executeCmd("clear")}
          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-neutral-400 text-[11px] transition-colors ml-auto"
          title="Clear screen"
        >
          <RefreshCw className="w-2.5 h-2.5" />
        </button>
      </div>
    </div>
  );
}
