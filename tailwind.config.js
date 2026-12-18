/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060708',
          900: '#0a0b0e',
          850: '#0e1014',
          800: '#13161b',
          700: '#1b1f26',
          600: '#272c35',
        },
        accent: {
          DEFAULT: '#8b9cff',
          soft: '#b4bfff',
          teal: '#6ee7d2',
          amber: '#f5c27a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139,156,255,0.25), 0 8px 40px -12px rgba(139,156,255,0.35)',
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(3%,-4%,0) scale(1.08)' },
        },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        scrollcue: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(200%)' } },
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        'drift-slow': 'drift 34s ease-in-out infinite reverse',
        shimmer: 'shimmer 6s linear infinite',
        scrollcue: 'scrollcue 1.8s cubic-bezier(.6,0,.4,1) infinite',
      },
    },
  },
  plugins: [],
}
