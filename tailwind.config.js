/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/views/**/*.ejs",
    "./public/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#06172d',
          900: '#0A2647', // Principal Azul Marino
          800: '#0d325e',
          700: '#144272', // Azul Acero
          600: '#1d5492',
          500: '#2C74B3', // Accent Blue
          400: '#468bca',
          300: '#75aadb',
          100: '#e6f0fa',
          50: '#f0f6fc'
        },
        steel: {
          900: '#112233',
          800: '#144272',
          700: '#205295',
          600: '#2C74B3',
          100: '#F5F7F8',
        },
        brand: {
          50: '#f0f5ff',
          100: '#e1ebff',
          200: '#cbe0ff',
          300: '#a6caff',
          400: '#78aaff',
          500: '#2C74B3',
          600: '#144272',
          700: '#0A2647',
          800: '#081e38',
          900: '#051324',
        },
        darkbg: {
          DEFAULT: '#0A2647',
          card: '#144272',
          border: '#205295'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
