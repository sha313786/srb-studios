"use client";

import { useEffect, useState, useRef } from "react";

interface TextScrambleProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

const GLYPHS = "01_#*!$&%/\\<>[]{}";

export default function TextScramble({
  text,
  className = "",
  triggerOnHover = true,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const frameRef = useRef<number | null>(null);

  const scramble = () => {
    let iteration = 0;
    const maxIterations = text.length;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const animate = () => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (iteration < maxIterations) {
        iteration += 1 / 2;
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    scramble();
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? scramble : undefined}
      className={`inline-block cursor-default font-mono ${className}`}
    >
      {displayText}
    </span>
  );
}
