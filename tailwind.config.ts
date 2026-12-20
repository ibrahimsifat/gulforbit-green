import type { Config } from "tailwindcss";

/**
 * Design tokens: docs/design/DESIGN-PLAN.md §3.
 * `leaf` is the main green scale (older pages use it too); `forest`, `sap`,
 * `shoot`, `sand`, `clay`, `bark` are the named brand tokens.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        // Logo colours (owner logo): navy ink and leaf green.
        navy: { DEFAULT: "#08355A" },
        brand: { green: "#13994A" },
        forest: { 900: "#0E3B2C", 800: "#134A36", 700: "#17573F" },
        sap: { 500: "#3E9B5B", 600: "#2F7F4A" },
        shoot: { 100: "#EEF8E4", 200: "#DDF2C8" },
        leaf: { 50: "#F1F8EA", 100: "#DDF2C8", 200: "#C2E4A8", 300: "#A8D98A", 500: "#3E9B5B", 600: "#2F7F4A", 700: "#17573F", 800: "#134A36", 900: "#0E3B2C" },
        sand: { 50: "#FBF8F2", 100: "#F6F1E7", 200: "#EDE4D2", 300: "#E2CFA6", 500: "#C9A66B" },
        clay: { 400: "#C9A26B" },
        bark: { 700: "#4A3B2E", 500: "#7A6652" },
        // Darker than WhatsApp brand green so white text passes WCAG AA (≥4.5:1).
        whatsapp: { DEFAULT: "#167C45", dark: "#11643A" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.25rem, 1.4rem + 3.6vw, 4rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-lg": ["clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)", { lineHeight: "1.2" }],
      },
      borderRadius: { tag: "6px", media: "16px" },
      boxShadow: { raise: "0 10px 30px -12px rgba(14, 59, 44, 0.25)" },
      transitionTimingFunction: { grow: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
