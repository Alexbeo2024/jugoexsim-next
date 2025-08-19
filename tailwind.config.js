
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b0b0f',
        soft: '#121218',
        card: '#161621',
        text: '#e9ecf1',
        muted: '#a8b0c2',
        brand: '#d6b25e'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.35)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    }
  },
  plugins: []
};
