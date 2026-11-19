/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#04070F",
        panel: "#0A2733",
        teal: {
          DEFAULT: "#1BB1CB",
          400: "#38BDF8",
          500: "#1BB1CB",
        },
        pvhubBlue: {
          DEFAULT: "#2F5BFF",
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#2F5BFF",
          600: "#2563EB",
          700: "#1D4ED8",
        },
        ink: "#0B1020",
        line: "#D6D9E0",
        btnDark: "#0A1226",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Manrope", "Inter", "sans-serif"],
      },
      keyframes: {
        corePulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.08)", opacity: "0.4" },
        },
        ocrLaser: {
          "0%": { top: "4%" },
          "100%": { top: "94%" },
        },
        radarRotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.25)", opacity: "0.75" },
        },
      },
      animation: {
        "core-pulse": "corePulse 3s ease-in-out infinite",
        "ocr-laser": "ocrLaser 3s ease-in-out infinite alternate",
        "radar-rotate": "radarRotate 4s linear infinite",
        "p-pulse": "pPulse 1.8s infinite",
      },
    },
  },
  plugins: [],
};
