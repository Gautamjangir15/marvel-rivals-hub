/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'marvel': ['"Marvel"', '"Bangers"', 'cursive'],
        'bangers': ['"Bangers"', 'cursive'],
        'rajdhani': ['"Rajdhani"', 'sans-serif'],
        'oswald': ['"Oswald"', 'sans-serif'],
      },
      colors: {
        'duelist': '#3B82F6',
        'vanguard': '#F97316',
        'strategist': '#22C55E',
        'marvel-gold': '#FBBF24',
        'marvel-red': '#EF4444',
      },
    },
  },
  plugins: [],
}