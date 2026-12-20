"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("srb_preloader_seen") === "1") {
      return;
    }

    setVisible(true);
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("srb_preloader_seen", "1");
          setVisible(false);
        }, 280);
      } else {
        setProgress(current);
      }
    }, 65);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="srb-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center px-6"
          aria-live="polite"
        >
          {/* Subtle architectural vertical grid */}
          <div className="absolute inset-0 arch-grid pointer-events-none opacity-80" />

          <div className="relative z-10 max-w-xl w-full text-center">
            <p className="label-mono text-muted mb-5">
              SRB STUDIOS — WEB ARCHITECTURE
            </p>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-paper leading-[1.08] mb-10">
              Engineering{" "}
              <span className="text-signal">Digital Assets</span>
              <br />
              Built to Perform.
            </h2>

            {/* Coral progress bar */}
            <div className="max-w-xs mx-auto">
              <div className="flex items-center justify-between label-mono text-[10px] text-muted mb-2.5">
                <span>Loading Studio</span>
                <span className="text-paper tabular-nums">{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-signal"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.12, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
