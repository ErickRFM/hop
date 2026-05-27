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
        ink: '#101018',
        glass: 'rgba(255,255,255,0.08)',
        champagne: '#f7d9a9',
        orchid: '#d8b4fe',
        neon: '#9ef7e4'
      },
      boxShadow: {
        glow: '0 0 38px rgba(158, 247, 228, 0.18)'
      }
    }
  },
  plugins: []
};
