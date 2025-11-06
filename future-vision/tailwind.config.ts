import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: "#2BD2FF",
          pink: "#FF3CAC",
          violet: "#784BA0",
          cyan: "#00F5FF",
          lime: "#C8FF00",
        },
        dark: {
          bg: "#05060A",
          surface: "#0B0E17",
        },
      },
      boxShadow: {
        neon: "0 0 6px rgba(43,210,255,0.8), 0 0 16px rgba(120,75,160,0.6)",
        glow: "0 0 20px rgba(255,60,172,0.5)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(43,210,255,0.25) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
