/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Apple-Music-inspired pink -> red blend, used as the app's signature gradient
        primary: {
          DEFAULT: '#FC3C44',
          light: '#FF6E76',
          dark: '#C22630',
        },
        accent: {
          DEFAULT: '#EC0C6D',
          light: '#FF4FA0',
          dark: '#A8004E',
        },
        ink: {
          DEFAULT: '#111827',
          light: '#1F2937',
          dark: '#030712',
        },
        paper: {
          DEFAULT: '#FDFBF7',
          muted: '#F5F1E9',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'spine-gradient': 'linear-gradient(135deg, #EC0C6D 0%, #FC3C44 55%, #FF7A45 100%)',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
