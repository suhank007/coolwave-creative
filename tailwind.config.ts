import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        heat: {
          DEFAULT: '#FF6B00',
          yellow: '#FFD000',
          red: '#FF3D00',
          dark: '#C94A00',
        },
        cool: {
          DEFAULT: '#00D4FF',
          light: '#A5F3FC',
          snow: '#E0F7FA',
          deep: '#0369A1',
        },
        brand: {
          bg: '#080808',
          dark: '#0D0D0D',
        },
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'spin-fast': 'spin 0.4s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
