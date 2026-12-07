/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#05050a',
        cream: '#05050a',
        surface: '#0d0f1a',
        ink: '#f8fafc',
        muted: '#cbd5e1',
        border: '#232742',
        primary: {
          DEFAULT: '#f59e0b',
          hover: '#d97706',
          btnStart: '#b45309',
          btnEnd: '#92400e',
        },
        gold: {
          DEFAULT: '#f59e0b',
          light: '#1c150c',
          soft: '#fbbf24',
        },
        accent: {
          rose: '#fb7185',
          violet: '#c4b5fd',
          teal: '#2dd4bf',
          sage: '#86efac',
        },
        decorative: {
          saffron: '#f59e0b',
          pink: '#f472b6',
          lilac: '#c4b5fd',
          aqua: '#5eead4',
          sage: '#86efac',
        },
        dark: {
          start: '#0a0b16',
          mid: '#070811',
          end: '#030408',
          teal: '#112233',
          text: '#ffffff',
          lilac: '#e9defa',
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
