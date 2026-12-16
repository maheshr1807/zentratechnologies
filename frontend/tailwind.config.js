/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        zentra: {
          navy: '#050914',
          navyLight: '#0B1328',
          blue: '#0052FF',
          cyan: '#00D4FF',
          bg: '#F8FAFC',
          text: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(5, 9, 20, 0.1)',
        glow: '0 12px 32px -8px rgba(0, 140, 255, 0.42)',
      },
    },
  },
  plugins: [],
};

