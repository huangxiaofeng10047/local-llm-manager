/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          900: "#0a0f1a",
          800: "#0f1626",
          700: "#141e30",
          600: "#1a2540",
        },
        obsidian: {
          900: "#0d1117",
          800: "#131a27",
          700: "#1b2435",
          600: "#243044",
          500: "#2d3a54",
        },
        neon: {
          cyan: "#00e5cc",
          teal: "#00d4aa",
          pink: "#e91e8c",
          magenta: "#c026d3",
          purple: "#7c3aed",
          lime: "#a3e635",
        },
        glass: {
          100: "rgba(255,255,255,0.04)",
          200: "rgba(255,255,255,0.07)",
          300: "rgba(255,255,255,0.1)",
          border: "rgba(255,255,255,0.08)",
        },
        status: {
          active: "#00e5cc",
          idle: "#ef4444",
          warn: "#f59e0b",
        },
      },
      boxShadow: {
        neon: "0 0 20px rgba(0, 229, 204, 0.35)",
        "neon-lg": "0 0 40px rgba(0, 229, 204, 0.25)",
        "neon-pink": "0 0 20px rgba(233, 30, 140, 0.35)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.3)",
      },
      backgroundImage: {
        "hero-grad":
          "linear-gradient(135deg, #0a0f1a 0%, #131a2e 30%, #1a1040 70%, #2d1a40 100%)",
        "accent-grad":
          "linear-gradient(135deg, #00e5cc 0%, #7c3aed 100%)",
        "pink-grad":
          "linear-gradient(135deg, #e91e8c 0%, #c026d3 100%)",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      keyframes: {
        glow: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(0, 229, 204, 0.3)" },
          "50%": { boxShadow: "0 0 25px rgba(0, 229, 204, 0.6)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        glow: "glow 2s ease-in-out infinite",
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
