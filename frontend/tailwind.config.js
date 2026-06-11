// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'norsal-blue': '#1E3A8A',
        'norsal-gold': '#D4AF37',
        'norsal-sand': '#F5E6D3',
      }
    },
  },
  plugins: [],
}