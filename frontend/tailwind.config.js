/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#eef9ff",
          100: "#d9f1ff",
          200: "#bce6ff",
          300: "#8ed8ff",
          400: "#57c1ff",
          500: "#2ca5ff",
          600: "#1584f5",
          700: "#0f6ce0",
          800: "#1457b5",
          900: "#0f2e5c",
          950: "#0a1c3d",
        },
        lagoon: {
          50: "#effef8",
          100: "#c9fdea",
          200: "#94f9d8",
          300: "#57edc2",
          400: "#25d8a8",
          500: "#0bbd90",
          600: "#049775",
          700: "#06795f",
          800: "#0a604c",
          900: "#0a4f40",
        },
        sand: {
          50: "#fffaf0",
          100: "#fff1d9",
          200: "#ffdfa8",
          300: "#ffc670",
        },
      },
      fontFamily: {
        display: ["'Clash Display'", "'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 46, 92, 0.25)",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at 15% 20%, #1584f5 0%, #0a1c3d 55%, #061229 100%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 4s ease-in-out infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
