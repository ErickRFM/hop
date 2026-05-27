/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        obsidian: '#08070c',
        pearl: '#fff7ed',
        champagne: '#f7d9a9',
        neon: '#9ef7e4',
        orchid: '#d8b4fe'
      },
      boxShadow: {
        glow: '0 0 48px rgba(158,247,228,.2)'
      }
    }
  },
  plugins: []
};
