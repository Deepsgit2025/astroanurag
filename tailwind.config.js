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
        ink: '#16173A',
        muted: '#443449',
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
          soft: '#B07D3A',
        },
        accent: {
          rose: '#45223B',
          violet: '#443449',
          teal: '#2A4E63',
          sage: '#697763',
        },
        decorative: {
          saffron: '#B07D3A',
          pink: '#45223B',
          lilac: '#443449',
          aqua: '#2A4E63',
          sage: '#697763',
        },
        dark: {
          start: '#45223B',
          mid: '#443449',
          end: '#16173A',
          teal: '#2A4E63',
          text: '#ffffff',
          lilac: '#e9defa',
        },
        sagittarius: {
          plum: '#45223B',
          violet: '#443449',
          midnight: '#16173A',
          teal: '#2A4E63',
          sage: '#697763',
          gold: '#B07D3A',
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
