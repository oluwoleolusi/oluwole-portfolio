/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Contrast on paper: ink-soft 6.8:1, ink-faint 4.6:1, signal 5.1:1 (WCAG AA for body text).
        paper: { DEFAULT: '#F2EEE5', deep: '#E8E1D3' },
        ink: {
          DEFAULT: '#17150F',
          soft: '#57514A',
          faint: '#69625A',
          inverse: '#B9B1A3',
        },
        line: { DEFAULT: '#D9D1C2', dark: '#3A362E' },
        signal: { DEFAULT: '#B3361A', light: '#FF8A65' },
        live: '#2C6E49',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        mega: ['clamp(2.6rem, 6.6vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        huge: ['clamp(2.1rem, 4.6vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        big: ['clamp(1.6rem, 3vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        meta: ['0.72rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },
      transitionTimingFunction: {
        folio: 'cubic-bezier(0.2, 0.7, 0.1, 1)',
      },
      maxWidth: {
        content: '1360px',
      },
    },
  },
  plugins: [],
}
