import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f5f3fc",
          100: "#ece8fa",
          200: "#d4ccf3",
          300: "#bfb3ed",
          400: "#9f8be7",
          500: "#8b73de",
          600: "#7558d4",
          700: "#5f42b8",
          800: "#4a3494",
          900: "#362670",
        },
        lime: {
          DEFAULT: "#ddf160",
          50: "#fafee8",
          100: "#f4fcc5",
          200: "#edfaa0",
          300: "#e5f77d",
          400: "#ddf160",
          500: "#c4d83a",
          600: "#a0b320",
          700: "#7a8a18",
          800: "#556110",
          900: "#30380a",
        },
        surface: {
          light: "#faf7f6",
          dark: "#161616",
        },
      },
    },
  },
  plugins: [],
};
export default config;
