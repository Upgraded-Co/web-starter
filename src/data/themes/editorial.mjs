// Editorial: warm bone background, near-black ink, desaturated sage accent.
// DM Sans throughout, Montserrat for uppercase labels. Sharp corners, thin
// borders, generous whitespace. Magazine-grade minimalism.

export default {
  name: 'Editorial',
  slug: 'editorial',
  description: 'Editorial minimalism. Warm bone bg, sage accent, sharp corners.',

  colors: {
    bg: '250 250 248',         // #FAFAF8 bone
    surface: '240 240 240',    // #F0F0F0 fog
    surfaceAlt: '229 229 227', // #E5E5E3 mist
    ink: '31 31 31',           // #1F1F1F
    inkMuted: '94 94 94',      // #5E5E5E
    accent: '107 127 106',     // #6B7F6A sage
    accentInk: '250 250 248',
    border: '229 229 227',
    invertBg: '31 31 31',
    invertInk: '250 250 248',
  },

  fonts: {
    sans: '"DM Sans", system-ui, sans-serif',
    display: '"DM Sans", system-ui, sans-serif',
    button: 'Montserrat, system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },

  fontImport:
    'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600&display=swap',

  radii: {
    sm: '0px',
    md: '0px',
    lg: '0px',
    pill: '9999px',
  },

  spacing: {
    section: '6rem',
    containerPx: '1.25rem',
    containerMd: '2rem',
  },

  layout: {
    container: '1240px',
    proseWidth: '65ch',
  },

  motifs: {
    buttonStyle: 'thin-border-caps',
    cardStyle: 'thin-border',
    headingCase: 'normal',
    eyebrowStyle: 'uppercase-tracked',
    sectionDividers: 'none',
  },
};
