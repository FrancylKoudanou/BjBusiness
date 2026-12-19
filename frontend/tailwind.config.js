/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F4F0E8",
          soft: "#FAF8F3",
          muted: "#E7E1D4",
        },
        noir: {
          DEFAULT: "#202522",
          deep: "#161A18",
        },
        terracotta: {
          DEFAULT: "#E76A38",
          hover: "#D35928",
        },
      },
      fontFamily: {
        display: ['"Sora"', '"Manrope"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: "24px",
        dock: "18px",
      },
      boxShadow: {
        card: "0 0 0 1px rgba(32, 37, 34, 0.08), 0 22px 44px -22px rgba(32, 37, 34, 0.22)",
        dock: "0 20px 48px -12px rgba(18, 22, 20, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      },
    },
  },
  plugins: [],
};
