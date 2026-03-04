/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fff0f6',
          100: '#ffe0ee',
          200: '#ffc0dd',
          300: '#ff8fbf',
          400: '#ff5ea0',
          500: '#ff2d7f',
          600: '#e6006e',
          700: '#b3005a',
          800: '#800040',
          900: '#4d0026',
        },
      },
    },
  },
  plugins: [],
};
