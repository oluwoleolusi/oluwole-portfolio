/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Contrast ratios measured against the surface each colour sits on (see docs/VISUAL-DIRECTION.md).
      colors: {
        // Neutral working surface: the products bring the colour.
        paper: { DEFAULT: '#F3F2EE', deep: '#E7E5DF' },
        ink: { DEFAULT: '#131210', soft: '#4D4B46', faint: '#66635C' }, // 16.7 / 7.8 / 5.4 on paper
        room: { DEFAULT: '#121110', text: '#EEEBE4', soft: '#A9A49A', line: '#34312C' }, // 15.8 / 7.6
        line: '#CFCCC4', // dividers only
        error: '#A3241C', // 6.6 on paper, 7.4 on white; always paired with a written message
        // Proofing marker: pins, highlights and focus. Never decoration.
        mark: '#FFDD33', // ink on mark 14.0; mark on room 14.1
        // Project environments, taken from each product's own palette.
        agoyin: { DEFAULT: '#B81F28', deep: '#7E1218' }, // white 6.4
        cal: { DEFAULT: '#1F4F38', soft: '#BFD9C9' }, // white 9.4, soft 6.3
        orenia: { DEFAULT: '#ECE6D8', gold: '#9C7A33', ink: '#15130E' }, // ink 14.9; gold is rules only (3.2)
        wolei: { DEFAULT: '#120B10', glow: '#C247A8', soft: '#C9B9C2' }, // soft 10.4; glow is light/large type only
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', '"Segoe UI"', 'Arial', 'sans-serif'],
        // The annotation voice: pinned decisions and margin notes only.
        note: ['Newsreader', 'Georgia', 'serif'],
      },
      fontSize: {
        mega: ['clamp(3.3rem, 9.4vw, 10.75rem)', { lineHeight: '0.88', letterSpacing: '-0.02em' }],
        huge: ['clamp(2.6rem, 6.2vw, 6.5rem)', { lineHeight: '0.92', letterSpacing: '-0.018em' }],
        big: ['clamp(1.9rem, 3.4vw, 3.5rem)', { lineHeight: '1', letterSpacing: '-0.012em' }],
        lede: ['clamp(1.15rem, 1.45vw, 1.4rem)', { lineHeight: '1.45' }],
        small: ['0.875rem', { lineHeight: '1.45' }],
      },
      transitionTimingFunction: {
        settle: 'cubic-bezier(0.2, 0.7, 0.1, 1)', // something arriving or coming forward
        swap: 'cubic-bezier(0.6, 0, 0.2, 1)', // a state change
      },
      maxWidth: { wrap: '1520px' },
    },
  },
  plugins: [],
}
