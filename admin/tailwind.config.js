/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A0B2E",
        "accent-purple": "#7B2BF9",
        "accent-gold": "#E2B15D",
        "bg-dark": "#0A0514",
        "bg-deep": "#050208",
      }
    },
  },
  plugins: [],
}
