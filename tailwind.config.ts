import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          dark: "#0B3D2E",
          green: "#1A6B4A",
          light: "#2D9B6A",
          grass: "#4ADE80"
        },
        gold: "#F5C542"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-bebas)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
