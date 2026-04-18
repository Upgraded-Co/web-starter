// Warm: cream backgrounds, terracotta accent, Fraunces display serif paired
// with Inter. Generous radii for a softer, more inviting feel. Good for
// lifestyle, hospitality, wellness, or heritage-leaning brands.

export default {
  name: 'Warm',
  slug: 'warm',
  description: 'Cream, terracotta, serif display. Soft radii. Friendlier and more tactile.',

  colors: {
    bg: '253 249 243',         // cream
    surface: '247 239 224',    // warm sand
    surfaceAlt: '235 222 197', // deeper sand
    ink: '42 32 28',           // espresso
    inkMuted: '110 92 80',     // walnut
    accent: '196 101 60',      // terracotta
    accentInk: '253 249 243',
    border: '224 210 185',
    invertBg: '42 32 28',
    invertInk: '253 249 243',
  },

  fonts: {
    sans: 'Inter, system-ui, sans-serif',
    display: '"Fraunces", Georgia, serif',
    button: 'Inter, system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },

  fontImport:
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap',

  radii: {
    sm: '6px',
    md: '12px',
    lg: '20px',
    pill: '9999px',
  },

  spacing: {
    section: '6rem',
    containerPx: '1.25rem',
    containerMd: '2rem',
  },

  layout: {
    container: '1200px',
    proseWidth: '62ch',
  },

  motifs: {
    buttonStyle: 'pill',
    cardStyle: 'shadow',
    headingCase: 'normal',
    eyebrowStyle: 'uppercase-tracked',
    sectionDividers: 'none',
  },
};
