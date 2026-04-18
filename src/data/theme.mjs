// Active theme. Change this import to re-skin the whole site.
//
// In production this sets the build-time defaults (Tailwind config, font
// preload). At runtime the Layout component honours a `data-theme` attribute
// on <html> so the playground can swap presets without a rebuild.
//
// Presets live in src/data/themes/. Add a new one by copying editorial.mjs
// and changing the values.

import editorial from './themes/editorial.mjs';
import warm from './themes/warm.mjs';
import darkTech from './themes/dark-tech.mjs';

export const presets = {
  editorial,
  warm,
  'dark-tech': darkTech,
};

// Change this line to re-skin the live site.
export const activeThemeSlug = 'editorial';

export const theme = presets[activeThemeSlug];

export default theme;
