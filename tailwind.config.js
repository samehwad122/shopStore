/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Franklin Gothic Medium'", "'Arial Narrow'", "Arial", "sans-serif"],
      },
      keyframes: {
        slideIn: {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        slideIn: "slideIn 0.3s ease forwards",
      },
    },
  },
  plugins: [],
};
