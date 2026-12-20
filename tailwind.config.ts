import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        leaf: { 50: "#f1f8f2", 100: "#dcefdf", 200: "#b9dec0", 500: "#2f8f4e", 600: "#23753e", 700: "#1d5e33", 800: "#184b2a", 900: "#123a21" },
        sand: { 50: "#fbf8f2", 100: "#f4ecdc", 300: "#e2cfa6", 500: "#c9a66b" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
