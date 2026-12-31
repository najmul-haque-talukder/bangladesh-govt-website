/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bd: {
          green: 'var(--bd-green)',
          'green-hover': 'var(--bd-green-hover)',
          'green-soft': 'var(--bd-green-soft)',
          red: 'var(--bd-red)',
          'red-soft': 'var(--bd-red-soft)',
          surface: 'var(--bd-surface)',
          card: 'var(--bd-card)',
          border: 'var(--bd-border)',
          text: 'var(--bd-text)',
          muted: 'var(--bd-muted)',
        },
      },
      fontFamily: {
        bn: ['"Anek Bangla"', '"Hind Siliguri"', '"Noto Sans Bengali"', '"Inter"', 'sans-serif'],
        en: ['"Inter"', '"Anek Bangla"', '"Hind Siliguri"', '"Noto Sans Bengali"', 'sans-serif'],
        sutonny: ['"SutonnyMJ"', '"Anek Bangla"', 'sans-serif'],
      },
      maxWidth: {
        portal: '1320px',
      },
    },
  },
  plugins: [],
};
