import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "rgba(12, 23, 42, 0.72)",
        line: "rgba(148, 163, 184, 0.18)",
        anomaly: "#f43f5e",
        normal: "#22c55e",
        ai: "#22d3ee"
      },
      boxShadow: {
        glow: "0 0 32px rgba(34, 211, 238, 0.12)",
        danger: "0 0 28px rgba(244, 63, 94, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
