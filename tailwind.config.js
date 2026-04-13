/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0D0A1A',
          bg2: '#100D20',
          bg3: '#13102A',
          bg4: '#0A0816',
          bg5: '#080611',
          gold: '#C9A84C',
          champagne: '#E8D9B0',
          muted: '#A89878',
          dim: '#7A6E5A',
          faint: '#6A6055',
          deep: '#4A4440',
        },
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        'cormorant-sc': ['"Cormorant SC"', 'serif'],
        jost: ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
