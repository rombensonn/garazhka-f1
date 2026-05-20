import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        asphalt: "#070706",
        "pit-black": "#0D0F0E",
        graphite: "#151816",
        carbon: "#1F2421",
        iron: "#2E3531",
        metal: "#B4B8AD",
        steel: "#7A837C",
        chalk: "#F4EFE3",
        signal: "#D33A22",
        "signal-dark": "#8F2418",
        forge: "#F47C2C",
        copper: "#B86A35",
        "warm-white": "#F4EFE3",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(211,58,34,0.22), 0 18px 65px rgba(0,0,0,0.46)",
        panel: "0 24px 80px rgba(0,0,0,0.34)",
        insetline: "inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -1px 0 rgba(0,0,0,0.36)",
      },
      backgroundImage: {
        "garage-grid":
          "linear-gradient(rgba(244,239,227,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,227,0.045) 1px, transparent 1px)",
        "scan-lines":
          "repeating-linear-gradient(90deg, rgba(244,239,227,0.045) 0 1px, transparent 1px 15px)",
      },
    },
  },
  plugins: [],
};

export default config;
