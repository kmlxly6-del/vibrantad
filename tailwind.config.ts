import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#debeef',
        peach: '#fadfd2',
        'purple-mid': '#59529c',
        black: '#0d0b20',
        dark: '#100e26',
        'dark-card': '#16142e',
        'dark-card-2': '#1c1a38',
        border: 'rgba(222,190,239,0.12)',
        muted: 'rgba(222,190,239,0.55)',
        secondary: 'rgba(250,223,210,0.75)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      maxWidth: {
        container: '1440px',
      },
      borderRadius: {
        card: '16px',
        pill: '100px',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #fadfd2 0%, #debeef 50%, #9b8fc0 100%)',
        'gradient-text': 'linear-gradient(135deg, #fadfd2 0%, #debeef 45%, #59529c 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(89,82,156,0.15) 0%, rgba(222,190,239,0.05) 100%)',
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
