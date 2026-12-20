import colors from 'tailwindcss/colors'
import plugin from 'tailwindcss/plugin'

const v = (name) => `rgb(var(--${name}) / <alpha-value>)`
const scale = (prefix, keys) => Object.fromEntries(keys.map((k) => [k, v(`${prefix}-${k}`)]))

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Every neutral and accent reads a CSS variable so the light theme can swap the whole palette (see index.css).
        white: v('c-white'),
        zinc: scale('z', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
        ink: scale('ink', [950, 900, 850, 800, 700, 600]),
        accent: { DEFAULT: v('a'), soft: v('a-soft'), teal: v('a-teal'), amber: v('a-amber') },
        emerald: { ...colors.emerald, ...scale('em', [200, 300, 400]) },
        amber: { ...colors.amber, ...scale('am', [200, 300]) },
        sky: { ...colors.sky, ...scale('sk', [100, 300, 400]) },
        rose: { ...colors.rose, ...scale('ro', [300]) },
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
  plugins: [plugin(({ addVariant }) => addVariant('light', 'html.light &'))],
}
