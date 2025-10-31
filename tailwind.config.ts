import { heroui } from "@heroui/theme";
import { Config } from "tailwindcss";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true, // Centers the container horizontally
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
    },
    extend: {
      fontFamily: {
        dosis: ["Dosis Variable", "sans-serif"],
        titillium: ["Titillium Web", "sans-serif"],
      },
      container: {
        center: true,
        padding: "2rem",
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
} satisfies Config;
