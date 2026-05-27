import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "footer-bg":
          "url('/footer-bg.svg')",
      },
      colors: {
        brand: {
          purple: "#9A4FF5",
          dark: "#050B17",
        },
      },
    },
  },
  plugins: [],
};

export default config;