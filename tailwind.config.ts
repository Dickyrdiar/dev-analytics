import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366F1",
          50: "#EEF0FD",
          100: "#E0E2FB",
          200: "#C2C6F7",
          300: "#A4A9F3",
          400: "#8085F0",
          500: "#6366F1",
          600: "#4347D9",
          700: "#3236B0",
          800: "#212487",
          900: "#10125E",
        },
        secondary: {
          DEFAULT: "#10B981",
          50: "#E6FAF3",
          100: "#C0F2E0",
          300: "#6BDFB3",
          500: "#10B981",
          700: "#0B7D58",
          900: "#053D2C",
        },
        tertiary: {
          DEFAULT: "#F43F5E",
          50: "#FEECEF",
          100: "#FDD0D8",
          300: "#FA94A6",
          500: "#F43F5E",
          700: "#B91D3A",
          900: "#5C0E1D",
        },
        neutral: {
          DEFAULT: "#0F172A",
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#EEF2F6",
          300: "#E2E8F0",
          400: "#CBD5E1",
          500: "#94A3B8",
          600: "#64748B",
          700: "#475569",
          800: "#334155",
          900: "#1E293B",
          950: "#0F172A",
        },
      },
      fontFamily: {
        headline: ["Geist", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
};

export default config;
