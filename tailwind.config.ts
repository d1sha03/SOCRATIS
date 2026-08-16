import type { Config } from "tailwindcss";

/* All theme colors are CSS variables (rgb triplets) so each room can flip
   between the dark gallery and the ivory gallery. `--gallery`, `--ink`,
   `--gold` etc. change meaning per room. */

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gallery: "rgb(var(--gallery) / <alpha-value>)",
        "gallery-deep": "rgb(var(--gallery-deep) / <alpha-value>)",
        "gallery-surface": "rgb(var(--gallery-surface) / <alpha-value>)",
        "gallery-raised": "rgb(var(--gallery-raised) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          soft: "rgb(var(--ink-soft) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
          faint: "rgb(var(--ink-faint) / <alpha-value>)",
          line: "rgb(var(--line) / <alpha-value>)",
          lineSoft: "rgb(var(--line-soft) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "rgb(var(--gold) / <alpha-value>)",
          seam: "rgb(var(--gold-seam) / <alpha-value>)",
          dim: "rgb(var(--gold-dim) / <alpha-value>)",
        },
        umber: "rgb(var(--umber) / <alpha-value>)",
        ochre: "rgb(var(--ochre) / <alpha-value>)",
        terracotta: "rgb(var(--terracotta) / <alpha-value>)",
        indigo: {
          DEFAULT: "rgb(var(--indigo) / <alpha-value>)",
          dust: "rgb(var(--indigo-dust) / <alpha-value>)",
        },
        moss: "rgb(var(--moss) / <alpha-value>)",
        burgundy: "rgb(var(--burgundy) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "Caveat", "cursive"],
        newspaper: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
      },
      letterSpacing: {
        wide2: "0.28em",
        wide3: "0.42em",
      },
      transitionTimingFunction: {
        slow: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        label: "0 20px 60px -18px rgba(0,0,0,0.6)",
        lift: "0 40px 110px -40px rgba(0,0,0,0.75)",
        glow: "0 0 60px -12px rgba(230,184,92,0.28)",
        paper: "0 30px 80px -40px rgba(58,48,30,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
