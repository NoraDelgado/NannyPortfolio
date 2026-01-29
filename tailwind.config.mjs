/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d4daca',
          300: '#b5c0a5',
          400: '#94a37e',
          500: '#6b7c5e',
          600: '#556349',
          700: '#434d3a',
          800: '#373f31',
          900: '#2f352a',
        },
        accent: {
          50: '#fef7f0',
          100: '#fdecd9',
          200: '#f9d5b2',
          300: '#f4b880',
          400: '#ee934d',
          500: '#e8945a',
          600: '#d4783f',
          700: '#b05e2e',
          800: '#8d4b2a',
          900: '#724025',
        },
        cream: '#fffbf5',
        charcoal: '#2d3436',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
