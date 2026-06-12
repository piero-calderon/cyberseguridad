/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#00FF66',
        electric: '#00BFFF',
        techred: '#FF3B30',
        deep: '#050505',
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'ui-monospace', 'monospace'],
        display: ['Orbitron', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(0,191,255,0.55)',
        'glow-green': '0 0 30px rgba(0,255,102,0.55)',
        'glow-red': '0 0 30px rgba(255,59,48,0.55)',
      },
      keyframes: {
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.85' },
          '50%': { opacity: '0.6' },
          '55%': { opacity: '0.9' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 8s linear infinite',
        'spin-slower': 'spinSlow 20s linear infinite',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        flicker: 'flicker 4s linear infinite',
        scanline: 'scanline 6s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
