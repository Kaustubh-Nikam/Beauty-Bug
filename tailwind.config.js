/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F5',
        blush: {
          50: '#FBF0F1',
          100: '#F9E9EC',
          200: '#F4D8DC',
          300: '#EEBFC6',
          400: '#E5A2AC',
          500: '#DB8592',
          600: '#C86D77',
        },
        espresso: {
          DEFAULT: '#1F1D1E',
          soft: '#4A4448',
          muted: '#8A8189',
        },
        error: '#C0392B',
        success: '#3E7C4F',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(31, 29, 30, 0.06)',
        'card-hover': '0 12px 32px rgba(31, 29, 30, 0.12)',
      },
    },
  },
  plugins: [],
};
