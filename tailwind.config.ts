import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noor: {
          green: "#00C896",
          gold: "#FFD700",
          purple: "#7C5CBF",
          sky: "#4DB8FF",
          pink: "#FF6EB4",
          bg: "#F8FDF9",
        },
        primary: {
          50: "#e6faf3",
          100: "#b3f0dd",
          200: "#80e6c7",
          300: "#4ddcb1",
          400: "#1ad29b",
          500: "#00C896",
          600: "#00a07a",
          700: "#00785c",
          800: "#00503e",
          900: "#002820",
        },
        gold: {
          50: "#fffbeb",
          100: "#fff3c4",
          200: "#ffe588",
          300: "#ffd700",
          400: "#f5c800",
          500: "#d4a900",
          600: "#b38f00",
          700: "#926f00",
          800: "#705500",
          900: "#4f3b00",
        },
        purple: {
          50: "#f3f0ff",
          100: "#e2d9ff",
          200: "#c4b3ff",
          300: "#a68dff",
          400: "#9370db",
          500: "#7C5CBF",
          600: "#6a4da6",
          700: "#573d8c",
          800: "#452e73",
          900: "#331f59",
        },
      },
      fontFamily: {
        heading: ["Fredoka One", "cursive"],
        body: ["Nunito", "sans-serif"],
        arabic: ["Amiri", "Noto Naskh Arabic", "serif"],
      },
      borderRadius: {
        card: "20px",
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        "pulse-slow": "pulse 3s infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(0, 200, 150, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(0, 200, 150, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
