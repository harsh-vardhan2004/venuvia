/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF5F0',
          100: '#FFE8DC',
          200: '#FFD0BA',
          300: '#FFAA85',
          400: '#FF7D4A',
          500: '#FF5A1F', // Venuvia vivid orange accent
          600: '#F0480C',
          700: '#C93605',
          800: '#A12D08',
          900: '#82270B',
          950: '#461002',
        },
        surface: {
          50: '#FCFBF9', // Warm off-white
          100: '#F7F6F2',
          200: '#EFEFEA',
          300: '#E3E2DC',
          400: '#C7C6BF',
          500: '#A3A29B',
        },
        ink: {
          900: '#141416', // Dark readable typography
          800: '#23262F',
          700: '#353945',
          600: '#5A6072',
          500: '#777E90',
          400: '#B1B5C3',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif'
        ],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(20, 20, 22, 0.05), 0 2px 6px -1px rgba(20, 20, 22, 0.03)',
        'card-hover': '0 12px 32px -4px rgba(20, 20, 22, 0.08), 0 4px 12px -2px rgba(20, 20, 22, 0.04)',
        'dropdown': '0 16px 36px -4px rgba(20, 20, 22, 0.12), 0 6px 12px -2px rgba(20, 20, 22, 0.06)',
      }
    },
  },
  plugins: [],
}
