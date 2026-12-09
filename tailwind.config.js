/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#fff7ed',
        cream: '#fff7ed',
        surface: '#ffffff',
        ink: '#271105',
        muted: '#5c341f',
        border: '#fed7aa',
        primary: {
          DEFAULT: '#c2410c',
          hover: '#9a3412',
          btnStart: '#c2410c',
          btnEnd: '#9a3412',
        },
        gold: {
          DEFAULT: '#c2410c',
          light: '#ffedd5',
          soft: '#f59e0b',
        },
        accent: {
          rose: '#be123c',
          violet: '#6b21a8',
          teal: '#0f766e',
          sage: '#15803d',
        },
        decorative: {
          saffron: '#ea580c',
          pink: '#fb7185',
          lilac: '#f59e0b',
          aqua: '#14b8a6',
          sage: '#22c55e',
        },
        dark: {
          start: '#7c2d12',
          mid: '#5c1d0c',
          end: '#431407',
          teal: '#9a3412',
          text: '#ffffff',
          lilac: '#fef08a',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        hindi: ['"Noto Sans Devanagari"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        btn: '999px',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(36, 26, 43, 0.05)',
        'soft-md': '0 10px 30px -4px rgba(36, 26, 43, 0.08)',
        'soft-lg': '0 20px 40px -6px rgba(36, 26, 43, 0.12)',
        photo: '0 20px 45px -10px rgba(36, 26, 43, 0.18)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 70s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
