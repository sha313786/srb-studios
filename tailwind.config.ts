import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#060607",
        elevated: "#0d0d10",
        surface: "#111115",
        paper: "#f5f2eb",
        muted: "#96969e",
        signal: {
          DEFAULT: "#e8b84b",
          lit: "#f6cf6e",
          dim: "rgba(232, 184, 75, 0.14)",
        },
        line: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          strong: "rgba(255, 255, 255, 0.16)",
        },
        // Backward-compatible aliases mapped to the architectural palette
        obsidian: {
          950: "#050505",
          900: "#09090b",
          850: "#0c0c0e",
          800: "#0e0e11",
          700: "#17171c",
          600: "#24242b",
        },
        gold: {
          light: "#fdf4d7",
          soft: "#f6cf6e",
          DEFAULT: "#e8b84b",
          metallic: "#c99728",
          dark: "#9e7319",
          amber: "#f6cf6e",
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #f6cf6e 0%, #e8b84b 55%, #c99728 100%)",
        "signal-glow":
          "radial-gradient(circle, rgba(246, 207, 110, 0.15) 0%, rgba(232, 184, 75, 0.05) 42%, transparent 68%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marqueeScroll 32s linear infinite",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.75", transform: "scale(1.04)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marqueeScroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
