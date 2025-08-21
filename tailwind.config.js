/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1E293B', // Slate 800
        'secondary': '#334155', // Slate 700
        'accent': '#14B8A6', // Teal 500
        'accent-hover': '#0D9488', // Teal 600
        'light': '#F1F5F9', // Slate 100
        'text-main': '#E2E8F0', // Slate 200
        'text-dark': '#0F172A', // Slate 900
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}