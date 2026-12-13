import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F4ECE1',
        },
        champagne: {
          100: '#F3E5D8',
          200: '#E6CEB5',
          300: '#D5B290',
          400: '#C49A71',
        },
        rose: {
          50: '#FCF5F6',
          100: '#F7E8EA',
          200: '#EED0D5',
          300: '#DFAAB3',
          400: '#C87D8A',
          500: '#B25E6D',
          600: '#964756',
          700: '#7B3845',
        },
        espresso: {
          700: '#3D312E',
          800: '#2B211E',
          900: '#1D1614',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'var(--font-malayalam)', 'sans-serif'],
        malayalam: ['var(--font-malayalam)', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 10px 35px -10px rgba(43, 33, 30, 0.07)',
        luxury: '0 20px 50px -15px rgba(178, 94, 109, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;