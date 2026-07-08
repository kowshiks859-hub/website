/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Light mode (Classic Suit)
        'light-bg': '#F8F8F8',
        'light-primary': '#FFD400',
        'light-secondary': '#111111',
        'light-accent': '#FFC107',
        'light-card': '#FFFFFF',
        // Dark mode (Blue Suit)
        'dark-bg': '#05070A',
        'dark-primary': '#2563EB',
        'dark-secondary': '#E2E8F0',
        'dark-accent': '#3B82F6',
        'dark-card': '#111827',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'blink': 'blink 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'grain': 'grain 8s steps(1) infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        blink: {
          '0%, 90%, 100%': { opacity: '1', transform: 'scale(1)' },
          '95%': { opacity: '0.2', transform: 'scale(0.8)' },
        },
        grain: {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '10%': { backgroundPosition: '10% 10%' },
          '20%': { backgroundPosition: '-10% -10%' },
          '30%': { backgroundPosition: '20% 20%' },
          '40%': { backgroundPosition: '-20% 5%' },
          '50%': { backgroundPosition: '15% -15%' },
          '60%': { backgroundPosition: '-5% 25%' },
          '70%': { backgroundPosition: '25% -5%' },
          '80%': { backgroundPosition: '-25% 15%' },
          '90%': { backgroundPosition: '5% -25%' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
