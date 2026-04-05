import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fbf7ef",
        "warm-cream": "#f5edd6",
        gold: "#c9a84c",
        "gold-light": "#e8c96a",
        "gold-dark": "#a07830",
        navy: "#1a1a2e",
        "navy-light": "#2d2d4a",
        "text-dark": "#2c2416",
        "text-muted": "#8b7355",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["DM Sans", "sans-serif"],
        arabic: ["Amiri", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
