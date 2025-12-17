/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#071321',
          dark: '#071321',
        },
        secondary: {
          DEFAULT: '#DDA01D',
          gold: '#DDA01D',
        },
        accent: {
          light: '#FFEDCB',
          brown: '#897456',
          blue: '#97ACCF',
          slate: '#6E7888',
          wine: '#230A12',
          warm: '#50353D',
        },
      },
    },
  },
  plugins: [],
};
