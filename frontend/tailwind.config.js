/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Palette values live in CSS variables (src/index.css) so the light and
      // dark themes can swap them without touching component classes.
      colors: {
        void: "rgb(var(--c-void) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",
        cyan: {
          glow: "rgb(var(--c-cyan) / <alpha-value>)",
        },
        violet: {
          glow: "rgb(var(--c-violet) / <alpha-value>)",
        },
        mint: "rgb(var(--c-mint) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgb(var(--c-violet) / var(--grid-alpha)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-violet) / var(--grid-alpha)) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgb(var(--c-cyan) / 0.15), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 20px rgb(var(--c-cyan) / 0.25)",
        "glow-violet": "0 0 20px rgb(var(--c-violet) / 0.25)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
