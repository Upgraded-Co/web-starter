/** @type {import('tailwindcss').Config} */
// Tailwind theme is driven by CSS custom properties defined in
// src/styles/global.css. The active preset lives in src/data/theme.mjs and
// can be overridden at runtime via a `data-theme` attribute on <html>.
//
// Legacy colour names (bone, ink, sage, fog, mist, muted) are kept as aliases
// to the new semantic tokens so existing pages keep working while we migrate.
// See src/data/themes/README.md for how to add a new preset.

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  safelist: [
    // Preserve theme attribute selectors so the playground switcher works
    'data-theme-editorial',
    'data-theme-warm',
    'data-theme-dark-tech',
  ],
  theme: {
    extend: {
      colors: {
        // --- New semantic tokens (theme-aware, preferred going forward) ---
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-alt': 'rgb(var(--color-surface-alt) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-ink': 'rgb(var(--color-accent-ink) / <alpha-value>)',
        'invert-bg': 'rgb(var(--color-invert-bg) / <alpha-value>)',
        'invert-ink': 'rgb(var(--color-invert-ink) / <alpha-value>)',

        // --- Legacy aliases (mapped to theme vars so they recolour per preset) ---
        bone: 'rgb(var(--color-bg) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        sage: 'rgb(var(--color-accent) / <alpha-value>)',
        fog: 'rgb(var(--color-surface) / <alpha-value>)',
        mist: 'rgb(var(--color-border) / <alpha-value>)',
        muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        display: 'var(--font-display)',
        button: 'var(--font-button)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius-md)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-pill)',
      },
      maxWidth: {
        prose: 'var(--prose-width)',
        container: 'var(--container)',
      },
      spacing: {
        section: 'var(--section-spacing)',
      },
    },
  },
  plugins: [],
};
