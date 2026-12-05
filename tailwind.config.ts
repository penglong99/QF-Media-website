import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep cinematic navy base
        background: '#001B2B',
        surface: '#00253A',
        deep: '#003B5C',
        card: '#173747',
        'card-light': '#1F4658',
        accent: {
          // Readable text/icon blue (refined from #0877AD for contrast on navy)
          DEFAULT: '#3FA9DE',
          deep: '#0877AD',
          dim: '#065A84',
          glow: '#7CC8F0',
        },
        lime: {
          DEFAULT: '#38bdf8',
          soft: '#7DD3FC',
        },
        muted: '#B8C7D1',
        border: 'rgba(255, 255, 255, 0.15)',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        label: ['"Roboto Condensed"', 'Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1320px',
      },
      boxShadow: {
        glass: '0 20px 50px -20px rgba(0, 8, 16, 0.75)',
        'glow-accent': '0 0 50px -10px rgba(8, 119, 173, 0.7)',
        'glow-lime': '0 10px 40px -10px rgba(56, 189, 248, 0.55)',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
        'aurora-a': 'auroraA 22s ease-in-out infinite',
        'aurora-b': 'auroraB 28s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        shine: {
          '0%': { backgroundPosition: '150% 0' },
          '60%, 100%': { backgroundPosition: '-50% 0' },
        },
        auroraA: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(8%, 6%, 0) scale(1.15)' },
        },
        auroraB: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1.1)' },
          '50%': { transform: 'translate3d(-10%, -4%, 0) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
