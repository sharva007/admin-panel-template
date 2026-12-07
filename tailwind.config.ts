import type { Config } from 'tailwindcss'

/**
 * Tailwind is wired to the CSS variables in src/styles/tokens.css.
 * Never hardcode a colour/blur/duration/easing/radius/shadow in a component — use these names.
 */
const withVar = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ink: { DEFAULT: withVar('ink'), soft: withVar('ink-soft') },
        brand: {
          DEFAULT: withVar('brand'),
          strong: withVar('brand-strong'),
          bright: withVar('brand-bright'),
          soft: withVar('brand-soft'),
        },
        canvas: withVar('canvas'),
        surface: { DEFAULT: withVar('surface'), raised: withVar('surface-raised'), dark: withVar('surface-dark') },
        line: { DEFAULT: withVar('line'), strong: withVar('line-strong') },
        content: {
          DEFAULT: withVar('content'),
          muted: withVar('content-muted'),
          subtle: withVar('content-subtle'),
          inverse: withVar('content-inverse'),
        },
        success: withVar('success'),
        warning: withVar('warning'),
        danger: withVar('danger'),
      },
      fontFamily: { sans: ['var(--font-sans)'], mono: ['var(--font-mono)'] },
      fontSize: {
        eyebrow: ['var(--text-eyebrow)', { lineHeight: '1.3', fontWeight: '500' }],
        xs: ['var(--text-xs)', { lineHeight: '1.5' }],
        sm: ['var(--text-sm)', { lineHeight: '1.55' }],
        base: ['var(--text-base)', { lineHeight: '1.6' }],
        lg: ['var(--text-lg)', { lineHeight: '1.5' }],
        xl: ['var(--text-xl)', { lineHeight: '1.35' }],
        '2xl': ['var(--text-2xl)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        '3xl': ['var(--text-3xl)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        hero: ['var(--text-hero)', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '700' }],
        '4xl': ['var(--text-4xl)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        float: 'var(--shadow-float)',
        focus: 'var(--shadow-focus)',
        glow: 'var(--shadow-glow)',
        glass: 'var(--glass-shadow)',
      },
      backdropBlur: {
        glass: 'var(--glass-blur)',
        'glass-subtle': 'var(--glass-blur-subtle)',
        'glass-strong': 'var(--glass-blur-strong)',
      },
      backgroundImage: {
        'brand-gradient': 'var(--gradient-brand)',
        'canvas-wash': 'var(--gradient-canvas)',
        'panel-dark': 'var(--gradient-panel)',
      },
      maxWidth: { page: 'var(--layout-max)' },
      spacing: {
        sidebar: 'var(--layout-sidebar)',
        header: 'var(--layout-header)',
        section: 'var(--space-section)',
        gutter: 'var(--space-gutter)',
        card: 'var(--space-card)',
      },
      transitionDuration: {
        DEFAULT: 'var(--dur-base)',
        fast: 'var(--dur-fast)',
        copy: 'var(--dur-copy)',
        base: 'var(--dur-base)',
        slow: 'var(--dur-slow)',
        enter: 'var(--dur-enter)',
      },
      transitionTimingFunction: {
        DEFAULT: 'var(--ease-out)',
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
        spring: 'var(--ease-spring)',
      },
    },
  },
  plugins: [],
} satisfies Config
