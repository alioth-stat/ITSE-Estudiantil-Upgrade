import { defineConfig } from '@tailwindcss/postcss';

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'itse-yellow': '#FFC107',
        'itse-yellow-dark': '#FFA000',
        'itse-yellow-light': '#FFECB3',
        'itse-blue': '#10466A',
        'itse-blue-dark': '#0B2F47',
        'decorative-yellow': '#FFD54F',
        'decorative-gray': '#CFD8DC',
      },
      fontFamily: {
        sans: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
})
