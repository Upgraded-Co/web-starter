// Theme shape reference. Every preset in this folder must export an object
// matching this structure. Colour values are space-separated RGB triples so
// Tailwind can compose them with its `/alpha-value` token.
//
// When you add a new token here, do three things:
//   1. Add it to every preset (editorial.mjs, warm.mjs, dark-tech.mjs).
//   2. Expose it as a CSS custom property in src/styles/global.css.
//   3. Reference it from tailwind.config.mjs so utility classes can use it.
//
// The idea: one file defines the visual brand, every component reads from it.

export const shape = {
  name: 'string',              // Display name shown in the playground switcher
  slug: 'string',              // URL-safe identifier used as data-theme attribute
  description: 'string',       // Short blurb for the switcher tooltip

  colors: {
    bg: 'r g b',               // Page background
    surface: 'r g b',          // Alt section background (cards, striped rows)
    surfaceAlt: 'r g b',       // Secondary alt surface (borders, hover states)
    ink: 'r g b',              // Primary text
    inkMuted: 'r g b',          // Secondary text
    accent: 'r g b',           // Brand accent (links, CTAs, highlights)
    accentInk: 'r g b',        // Text colour on top of accent
    border: 'r g b',           // Thin borders and dividers
    invertBg: 'r g b',         // Dark-on-light flipped sections (e.g. final CTA)
    invertInk: 'r g b',        // Text on invertBg
  },

  fonts: {
    sans: 'string',            // Body font stack
    display: 'string',         // Headings font stack
    button: 'string',          // Button and eyebrow labels
    mono: 'string',            // Optional monospace accent
  },

  // A single Google Fonts URL that loads every family used by this preset.
  // The Layout loads this and nothing else, keeping font payload minimal.
  fontImport: 'string',

  radii: {
    sm: '0px',                 // Small radius (inputs, tags)
    md: '0px',                 // Default card / button radius
    lg: '0px',                 // Feature cards, hero images
    pill: '9999px',            // Always pill for chip-style tags
  },

  spacing: {
    section: '6rem',           // Default section vertical padding
    containerPx: '1.25rem',    // Container horizontal padding on mobile
    containerMd: '2rem',       // Container horizontal padding on tablet+
  },

  layout: {
    container: '1240px',       // Max page width
    proseWidth: '65ch',         // Long-form reading width
  },

  // Visual motif switches. Components use these to conditionally render
  // different looks without the theme needing to override their markup.
  motifs: {
    buttonStyle: 'thin-border-caps',   // thin-border-caps | pill | rounded | ghost
    cardStyle: 'thin-border',          // thin-border | shadow | glass | flat
    headingCase: 'normal',              // normal | tight-uppercase
    eyebrowStyle: 'uppercase-tracked',  // uppercase-tracked | mono-number | hidden
    sectionDividers: 'none',            // none | hairline | gradient
  },
};
