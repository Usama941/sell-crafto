import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic (flip with .dark via CSS variables)
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        muted: "var(--muted)",
        edge: "var(--edge)",
        // Fixed brand anchors (CTAs, accents)
        ink: "#0B0B14",
        "off-white": "#F6F4FF",
        "purple-deep": "#3B0F91",
        purple: "#7C3AED",
        violet: "#9D5CFF",
        orange: "#F97316",
        amber: "#FBBF24",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      spacing: {
        section: "7.5rem",
        "section-sm": "5rem",
      },
      letterSpacing: {
        display: "-0.045em",
      },
      backgroundImage: {
        "signature-gradient":
          "linear-gradient(135deg, #3B0F91, #7C3AED)",
      },
      boxShadow: {
        "orange-glow": "0 0 40px rgba(249, 115, 22, 0.35)",
        "orange-glow-lg": "0 0 80px rgba(249, 115, 22, 0.45)",
      },
      transitionProperty: {
        theme: "background-color, border-color, color, fill, stroke, box-shadow",
      },
    },
  },
  plugins: [],
};
export default config;
