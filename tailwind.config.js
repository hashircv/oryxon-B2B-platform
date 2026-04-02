/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        heading: ['Barlow Condensed', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        oil: {
          black: '#0A0A0B',
          dark: '#111114',
          card: '#18181C',
          border: '#2A2A30',
          amber: '#F5A623',
          gold: '#E8C84A',
          fire: '#FF5722',
          steel: '#8B9BB4',
          mist: '#C4CDD8',
          green: '#22C55E',
          red: '#EF4444',
        },
      },
      backgroundImage: {
        'grid-pattern': `radial-gradient(circle at 1px 1px, rgba(245,166,35,0.15) 1px, transparent 0)`,
        'hero-gradient': 'linear-gradient(135deg, #0A0A0B 0%, #1a1206 50%, #0A0A0B 100%)',
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          from: { boxShadow: '0 0 10px rgba(245,166,35,0.3)' },
          to: { boxShadow: '0 0 25px rgba(245,166,35,0.7)' },
        }
      },
    },
  },
  plugins: [],
}
