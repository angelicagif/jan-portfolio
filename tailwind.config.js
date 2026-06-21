/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a', // Deep dark cinema background
        surface: '#121212',    // Card & container surface
        accent: '#ffffff',     // Crisp high-contrast white text
        muted: '#8e8e93',      // Sleek gray typography
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Professional sans font
      },
    },
  },
  plugins: [],
}