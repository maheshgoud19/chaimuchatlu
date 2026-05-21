/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chai: '#8B5A2B',
        coffee: '#D2B48C',
        vintage: '#F5DEB3',
        rust: '#CD5C5C',
        sepia: '#704214',
        gold: '#DAA520',
        warm: '#FAF0E6'
      },
      fontFamily: {
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
        vintage: ['"Courier New"', 'Courier', 'monospace'],
        modern: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
