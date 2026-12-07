/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#fbf7f0',
        cream: '#fbf7f0',
        surface: '#ffffff',
        ink: '#241a2b',
        muted: '#5a4e60',
        border: '#eadfce',
        primary: {
          DEFAULT: '#9a5b0f',
          hover: '#824c0c',
          btnStart: '#a95e0c',
          btnEnd: '#8f4f0a',
        },
        gold: {
          DEFAULT: '#9a5b0f',
          light: '#fdf6ea',
          soft: '#ecc17c',
        },
        accent: {
          rose: '#b0245f',
          violet: '#5b3ba8',
          teal: '#0f766e',
        },
        decorative: {
          saffron: '#f59e0b',
          pink: '#f472b6',
          lilac: '#c4b5fd',
          aqua: '#5eead4',
        },
        dark: {
          start: '#2a1747',
          end: '#1b1033',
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
