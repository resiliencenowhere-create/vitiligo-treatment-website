/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dbe5f0',
          200: '#b8cce4',
          300: '#8aa9d2',
          400: '#5a7fb8',
          500: '#3a5d99',
          600: '#2a4678',
          700: '#1e3559',
          800: '#162642',
          900: '#0e1a30',
          950: '#070f1f',
        },
        softblue: {
          50: '#f3f8fc',
          100: '#e3eff8',
          200: '#c9dff2',
          300: '#a3c8e8',
          400: '#74a8d8',
          500: '#5088c4',
          600: '#3c6ba8',
          700: '#335688',
          800: '#2c4870',
          900: '#273e5e',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd2',
          200: '#ead7a3',
          300: '#ddbd6e',
          400: '#d3a648',
          500: '#c08f2e',
          600: '#a4731f',
          700: '#835918',
          800: '#6c481a',
          900: '#5b3d19',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"SF Pro Display"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
