import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      opacity: {
        "2": "0.02",
        "3": "0.03",
        "6": "0.06",
        "8": "0.08",
        "12": "0.12",
        "15": "0.15",
        "18": "0.18",
      },
      colors: {
        ember: {
          DEFAULT: "#ff6b1a",
          50: "#fff3eb",
          100: "#ffe2cc",
          200: "#ffc299",
          300: "#ff9d66",
          400: "#ff7833",
          500: "#ff6b1a",
          600: "#e64d00",
          700: "#bf3d00",
          800: "#993100",
          900: "#732500",
        },
        fire: {
          red: "#ff2200",
          orange: "#ff4500",
          amber: "#ffa500",
          gold: "#ffcc00",
        },
        dark: {
          900: "#040404",
          800: "#0a0a0a",
          700: "#111111",
          600: "#181818",
          500: "#222222",
          400: "#2a2a2a",
          300: "#333333",
        },
        cream: "#f5f0e8",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        heading: ["var(--font-bebas)", "Impact", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fire-pulse": "fire-pulse 4s ease-in-out infinite",
        "fire-pulse-2": "fire-pulse-2 3.2s ease-in-out infinite",
        "fire-pulse-3": "fire-pulse-3 2.5s ease-in-out infinite",
        "ember-rise": "ember-rise 3s ease-out infinite",
        "ember-rise-2": "ember-rise 4s ease-out 1.5s infinite",
        "ember-rise-3": "ember-rise 2.5s ease-out 0.8s infinite",
        "float": "float 6s ease-in-out infinite",
        "grain": "grain 0.1s steps(1) infinite",
        "marquee": "marquee 30s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      keyframes: {
        "fire-pulse": {
          "0%, 100%": { transform: "scale(1) translateY(0)", opacity: "0.7" },
          "50%": { transform: "scale(1.12) translateY(-4%)", opacity: "0.9" },
        },
        "fire-pulse-2": {
          "0%, 100%": { transform: "scale(1) translateX(0)", opacity: "0.55" },
          "33%": { transform: "scale(1.18) translateX(3%)", opacity: "0.75" },
          "66%": { transform: "scale(0.92) translateX(-3%)", opacity: "0.6" },
        },
        "fire-pulse-3": {
          "0%, 100%": { transform: "scale(1) translate(0,0)", opacity: "0.45" },
          "50%": { transform: "scale(1.25) translate(-3%, -5%)", opacity: "0.65" },
        },
        "ember-rise": {
          "0%": { transform: "translateY(0) translateX(0) scale(1)", opacity: "1" },
          "60%": { opacity: "0.6" },
          "100%": { transform: "translateY(-180px) translateX(var(--drift, 20px)) scale(0.15)", opacity: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "grain": {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-2%,-3%)" },
          "20%": { transform: "translate(3%,2%)" },
          "30%": { transform: "translate(-1%,4%)" },
          "40%": { transform: "translate(2%,-2%)" },
          "50%": { transform: "translate(-3%,1%)" },
          "60%": { transform: "translate(1%,-3%)" },
          "70%": { transform: "translate(-2%,3%)" },
          "80%": { transform: "translate(3%,-1%)" },
          "90%": { transform: "translate(-1%,2%)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 30px rgba(255,107,26,0.3), 0 0 60px rgba(255,69,0,0.15)" },
          "50%": { boxShadow: "0 0 60px rgba(255,107,26,0.6), 0 0 120px rgba(255,69,0,0.3)" },
        },
      },
      backgroundImage: {
        "fire-radial": "radial-gradient(ellipse at 50% 120%, #ff4500 0%, #ff6b1a 25%, rgba(255,107,26,0.1) 60%, transparent 80%)",
        "fire-top": "radial-gradient(ellipse at 50% -20%, #ff4500 0%, transparent 60%)",
        "gradient-dark": "linear-gradient(to bottom, #040404 0%, #0a0a0a 100%)",
        "gradient-card": "linear-gradient(135deg, #111111 0%, #181818 100%)",
      },
      boxShadow: {
        fire: "0 0 40px rgba(255,107,26,0.4), 0 0 80px rgba(255,69,0,0.2)",
        "fire-lg": "0 0 80px rgba(255,107,26,0.5), 0 0 160px rgba(255,69,0,0.25)",
        ember: "0 0 20px rgba(255,165,0,0.5), 0 0 40px rgba(255,107,26,0.3)",
        card: "0 4px 30px rgba(0,0,0,0.7)",
        "card-hover": "0 8px 60px rgba(0,0,0,0.9), 0 0 40px rgba(255,107,26,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
