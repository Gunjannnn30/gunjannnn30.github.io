import type { Config } from 'tailwindcss';

/* One type scale and one spacing scale, defined once here and in styles.css.
   Nothing on the page sets a font size or a margin outside these. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        deep: 'var(--bg-deep)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        'ink-3': 'var(--ink-3)',
        line: 'var(--line)',
        'line-2': 'var(--line-2)',
        green: 'var(--green)',
        'green-dim': 'var(--green-dim)',
        sand: 'var(--sand)',
      },
      fontFamily: {
        serif: 'var(--serif)',
        sans: 'var(--body)',
        mono: 'var(--mono)',
      },
      fontSize: {
        micro: ['var(--t-micro)', { lineHeight: '1', letterSpacing: '0.18em' }],
        sm: ['var(--t-sm)', { lineHeight: '1.55' }],
        base: ['var(--t-base)', { lineHeight: '1.62' }],
        lead: ['var(--t-lead)', { lineHeight: '1.48', letterSpacing: '-0.005em' }],
        t3: ['var(--t-3)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        t4: ['var(--t-4)', { lineHeight: '1.04', letterSpacing: '-0.022em' }],
        t5: ['var(--t-5)', { lineHeight: '1.01', letterSpacing: '-0.028em' }],
        t6: ['var(--t-6)', { lineHeight: '0.97', letterSpacing: '-0.032em' }],
        display: ['var(--t-display)', { lineHeight: '0.88', letterSpacing: '-0.038em' }],
      },
      maxWidth: {
        shell: 'var(--maxw)',
        measure: '34ch',
        'measure-wide': '58ch',
      },
      spacing: {
        section: 'var(--section-y)',
        gut: 'var(--gut)',
      },
      transitionTimingFunction: {
        ease: 'var(--ease)',
        'ease-out': 'var(--ease-out)',
      },
      transitionDuration: {
        1: '160ms',
        2: '320ms',
        3: '640ms',
      },
    },
  },
  plugins: [],
} satisfies Config;
