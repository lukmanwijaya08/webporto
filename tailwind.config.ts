import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        mono: {
          bg: "#F8FAFC",
          secondary: "#F1F5F9",
          surface: "#E2E8F0",
          hover: "#E8EEF5",
          text: "#0F172A",
          subtext: "#475569",
          muted: "#64748B",
          border: "#E2E8F0",
          borderStrong: "#CBD5E1",
          dark: "#0F172A",
          accent: "#5B7B8C",
        },
      },
    },
  },
  plugins: [],
};
export default config;
