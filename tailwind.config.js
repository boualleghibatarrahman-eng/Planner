/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101A35',
          dark: '#0A1124',
          light: '#1B2A52',
        },
        royal: {
          DEFAULT: '#345B9A',
          light: '#4A75BC',
        },
        baby: {
          DEFAULT: '#A9C9ED',
          light: '#CBE2F7',
        },
        lavender: {
          DEFAULT: '#B8A9D9',
          light: '#D4CBEB',
        },
        softwhite: {
          DEFAULT: '#F4F6FA',
          dark: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
