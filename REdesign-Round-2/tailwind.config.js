/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0a',
        grid: '#262626',
        availability: '#34d399',
      },
    },
  },
  plugins: [],
}

