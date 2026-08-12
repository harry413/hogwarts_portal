

const config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0a0e1a',
        'midnight-light': '#121a2e',
        'charcoal': '#1a1a2e',
        'burgundy': '#3d0c02',
        'burgundy-deep': '#2a0801',
        'forest': '#0d2818',
        'forest-deep': '#071a0f',
        'gold': '#c9a84c',
        'gold-bright': '#e8d5a3',
        'gold-dim': '#8a7335',
        'bronze': '#8b7355',
        'parchment': '#f4e4c1',
        'parchment-dim': '#c4b494',
        'moonlight': '#e8e8f0',
        'moonlight-dim': '#a0a0b8',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Cinzel', 'serif'],
        body: ['Inter', 'Manrope', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'flicker': 'flicker 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'steam': 'steam 8s ease-out infinite',
        'lightning': 'lightning 0.2s ease-out',
        'grain': 'grain 8s steps(10) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
          '25%, 75%': { opacity: '0.9' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.6' },
          '100%': { transform: 'translateY(-100px) scale(1.5)', opacity: '0' },
        },
        lightning: {
          '0%': { opacity: '0' },
          '10%': { opacity: '1' },
          '20%': { opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: {
    "@tailwindcss/postcss": {},
  }
}

export default config
