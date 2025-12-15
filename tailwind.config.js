/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#2bee79",
        "background-light": "#f6f8f7",
        "background-dark": "#102217",
        "surface-light": "#ffffff",
        "surface-dark": "#1a2c20",
        "text-main": "#111814",
        "text-secondary": "#618971",
        "border-light": "#dbe6df",
        "border-dark": "#2a4030",
      },
      fontFamily: {
        "display": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Noto Sans", "sans-serif"],
      },
      borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
    },
  },
  plugins: [],
}