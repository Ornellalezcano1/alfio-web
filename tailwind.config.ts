import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-purple": {
          50: "#f4eff9",
          100: "#e7dbf2",
          200: "#d3bdea",
          300: "#b895df",
          400: "#9c6ad0",
          500: "#6A3FA0", // Base
          600: "#68309a",
          700: "#552580",
          800: "#48216c",
          900: "#3c1c58",
          950: "#2a0b41",
        },
        "brand-amethyst": {
          50: "#f6f4fa",
          100: "#ebe6f4",
          200: "#d8cde9",
          300: "#bea8d9",
          400: "#a992d0",
          500: "#9C86C8", // Base
          600: "#896ab7",
          700: "#7550a4",
          800: "#523776",
          900: "#442f61",
          950: "#2d1c44",
        },
        "text-main": {
          50: "#f5f4f6",
          100: "#e2dfe6",
          200: "#c6c0cd",
          300: "#a298ac",
          400: "#786a86",
          500: "#24182F", // Base
          600: "#1e1327",
          700: "#160e1d",
          800: "#110b16",
          900: "#0b070f",
          950: "#060408",
        },
        "surface-platinum": {
          50: "#ffffff",
          100: "#fafafc",
          200: "#f6f7f9",
          300: "#f4f6f8",
          400: "#f3f5f8",
          500: "#F2F4F7", // Base
          600: "#d9dbe0",
          700: "#b5b7bc",
          800: "#919397",
          900: "#6d6e72",
          950: "#48494c",
        },
        "structural-gray": {
          50: "#f6f6f7",
          100: "#e8e9eb",
          200: "#d1d2d7",
          300: "#aeb1b9",
          400: "#9d9fa7",
          500: "#8E919A", // Base
          600: "#71747e",
          700: "#595c64",
          800: "#3e3f45",
          900: "#35363b",
          950: "#232326",
        },
        "accent-olive": {
          50: "#f5f6f2",
          100: "#e7eae0",
          200: "#ced5c2",
          300: "#b0bb9e",
          400: "#91a07c",
          500: "#6F7A5A", // Base
          600: "#565f46",
          700: "#444c38",
          800: "#383f2e",
          900: "#303528",
          950: "#1a1e14",
        },
        black: {
          50: "#e6e6e6",
          100: "#cccccc",
          200: "#999999",
          300: "#666666",
          400: "#333333",
          500: "#000000", // Base
          600: "#000000",
          700: "#000000",
          800: "#000000",
          900: "#000000",
          950: "#000000",
        },
      },
      fontFamily: {
        heading: ["var(--font-futura)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
