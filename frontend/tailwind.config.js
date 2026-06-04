/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#07110f",
        panel: "#0b1614",
        card: "#0f201c",
        line: "#18352d",
        glow: "#7dffb3",
        glowSoft: "#b4ffd0",
        ink: "#ecfff3",
        muted: "#92b3a3",
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(125,255,179,0.15), 0 12px 40px rgba(0,0,0,0.45), 0 0 36px rgba(125,255,179,0.12)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(125,255,179,0.07) 1px, transparent 0)",
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        floatIn: "floatIn 260ms ease-out",
      },
    },
  },
  plugins: [],
};
