// Dark Tech: near-black canvas, electric blue accent, Geist Sans + Geist Mono.
// Small subtle radii, glass card surfaces, mono-number eyebrows. Reads like a
// Vercel or Linear landing page. Good for SaaS, dev tools, B2B platforms.

export default {
  name: 'Dark Tech',
  slug: 'dark-tech',
  description: 'Near-black canvas, electric accent, Geist mono eyebrows. Modern SaaS energy.',

  colors: {
    bg: '10 10 12',
    surface: '22 22 26',
    surfaceAlt: '34 34 40',
    ink: '240 240 242',
    inkMuted: '150 150 158',
    accent: '98 182 255',       // electric sky blue
    accentInk: '10 10 12',
    border: '40 40 48',
    invertBg: '240 240 242',
    invertInk: '10 10 12',
  },

  fonts: {
    sans: '"Geist", system-ui, sans-serif',
    display: '"Geist", system-ui, sans-serif',
    button: '"Geist", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  },

  fontImport:
    'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600;700;800&display=swap',

  radii: {
    sm: '2px',
    md: '6px',
    lg: '10px',
    pill: '9999px',
  },

  spacing: {
    section: '7rem',
    containerPx: '1.25rem',
    containerMd: '2rem',
  },

  layout: {
    container: '1280px',
    proseWidth: '62ch',
  },

  motifs: {
    buttonStyle: 'rounded',
    cardStyle: 'glass',
    headingCase: 'normal',
    eyebrowStyle: 'mono-number',
    sectionDividers: 'hairline',
  },
};
