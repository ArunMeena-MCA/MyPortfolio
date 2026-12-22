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
        // A tint (white in dark, ink in light) at a low base alpha so hairlines read on glass.
        border: "rgb(var(--c-border) / calc(var(--border-alpha) * <alpha-value>))",
        cyan: {
          glow: "rgb(var(--c-cyan) / <alpha-value>)",
        },
        violet: {
          glow: "rgb(var(--c-violet) / <alpha-value>)",
        },
        mint: "rgb(var(--c-mint) / <alpha-value>)",
        pink: {
          glow: "rgb(var(--c-pink) / <alpha-value>)",
        },
        amber: {
          glow: "rgb(var(--c-amber) / <alpha-value>)",
        },
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        label: "0.14em",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgb(var(--c-ink) / var(--grid-alpha)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-ink) / var(--grid-alpha)) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(45% 45% at 30% 0%, rgb(var(--c-cyan) / var(--glow-alpha)), transparent 70%), radial-gradient(45% 45% at 72% 5%, rgb(var(--c-violet) / var(--glow-alpha)), transparent 70%)",
        aurora: "linear-gradient(100deg, rgb(var(--c-cyan)), rgb(var(--c-violet)) 50%, rgb(var(--c-pink)))",
      },
      boxShadow: {
        // Layered "spatial" elevation: contact shadow + ambient tinted shadow.
        glow: "0 1px 2px rgb(var(--shadow-tint) / 0.08), 0 12px 32px -12px rgb(var(--shadow-tint) / var(--shadow-alpha))",
        "glow-violet": "0 1px 2px rgb(var(--shadow-tint) / 0.08), 0 12px 32px -12px rgb(var(--c-violet) / 0.35)",
        lift: "0 2px 4px rgb(var(--shadow-tint) / 0.06), 0 24px 60px -18px rgb(var(--shadow-tint) / var(--shadow-alpha))",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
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
