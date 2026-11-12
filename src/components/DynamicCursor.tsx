"use client";

import { useEffect, useState } from "react";

export default function DynamicCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isProject, setIsProject] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Enable for any desktop/laptop viewport > 768px
    if (typeof window === "undefined" || window.innerWidth < 768) return;

    let currentMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let currentRing = { ...currentMouse };
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      currentMouse = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const updateRing = () => {
      currentRing.x += (currentMouse.x - currentRing.x) * 0.2;
      currentRing.y += (currentMouse.y - currentRing.y) * 0.2;
      setRingPosition({ x: currentRing.x, y: currentRing.y });
      animId = requestAnimationFrame(updateRing);
    };

    window.addEventListener("mousemove", onMouseMove);
    animId = requestAnimationFrame(updateRing);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-project-hover]") || target.closest("article")) {
        setIsProject(true);
        setIsHovering(true);
      } else if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("select") ||
        target.closest("textarea") ||
        target.closest("[role='button']") ||
        target.closest(".cursor-pointer")
      ) {
        setIsHovering(true);
        setIsProject(false);
      } else {
        setIsHovering(false);
        setIsProject(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Central Sharp Gold Dot */}
      <div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-gold -translate-x-1/2 -translate-y-1/2 pointer-events-none shadow-[0_0_8px_#D4AF37]"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      />

      {/* Outer Smooth Trailing Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full border -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-[width,height,background-color,border-color,box-shadow] duration-200 flex items-center justify-center ${
          isProject
            ? "w-28 h-28 bg-gold/90 border-gold shadow-[0_0_40px_rgba(212,175,55,0.7)] backdrop-blur-sm"
            : isHovering
            ? "w-14 h-14 bg-gold/15 border-gold shadow-[0_0_20px_rgba(212,175,55,0.35)]"
            : "w-9 h-9 border-gold/50 bg-gold/5"
        }`}
        style={{
          transform: `translate3d(${ringPosition.x}px, ${ringPosition.y}px, 0)`,
        }}
      >
        {isProject && (
          <span className="font-heading font-black text-xs text-obsidian-950 uppercase tracking-widest">
            EXPLORE ↗
          </span>
        )}
      </div>
    </div>
  );
}
