/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#e8eef7',
          100: '#c5d4ec',
          200: '#9eb8df',
          300: '#769cd2',
          400: '#5887c9',
          500: '#3a72c0',
          600: '#2c5fa8',
          700: '#1d4b8c',
          800: '#0f3870',
          900: '#0a2550',
          950: '#061530',
        },
        gold: {
          300: '#f5d87a',
          400: '#f0c84a',
          500: '#d4a817',
          600: '#b8920f',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
