/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        editorial: {
          paper: '#FAF8F5',
          cream: '#F3EFEA',
          sand: '#E6DFD5',
          ink: '#14171F',
          navy: '#151F46',
          gold: '#C5A059',
          goldLight: '#E5CFA0',
          terracotta: '#B85D3B',
          sage: '#3D6B58',
          slate: '#5C6470',
        }
      },
      boxShadow: {
        'editorial': '0 20px 50px -15px rgba(20, 23, 31, 0.08)',
        'editorial-lg': '0 30px 70px -15px rgba(20, 23, 31, 0.16)',
      }
    },
  },
  plugins: [],
};
