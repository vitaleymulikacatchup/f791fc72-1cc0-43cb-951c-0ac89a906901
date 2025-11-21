/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#6CBE45',
        'brand-green-dark': '#5BA83A',
        'brand-green-light': '#7DD14F',
        'gray-light': '#F8F9FA',
        'gray-medium': '#E9ECEF',
        'gray-dark': '#495057'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-pattern': 'linear-gradient(135deg, #6CBE45 0%, #5BA83A 100%)'
      }
    },
  },
  plugins: [],
}