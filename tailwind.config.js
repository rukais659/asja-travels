/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030A14',
          900: '#050E1D',
          800: '#0A1628',
          700: '#0D1F3C',
          600: '#112240',
          500: '#162B50',
          400: '#1B3A6B',
          300: '#234D8A',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C97A',
          dark:    '#9E7A2A',
          muted:   'rgba(201,168,76,0.15)',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans:    ['"Jost"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
