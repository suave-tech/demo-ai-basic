import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          900: "#1e1b4b",
          700: "#4338ca",
          500: "#6366f1",
          100: "#eef2ff",
        },
      },
    },
  },
  plugins: [],
};
export default config;
