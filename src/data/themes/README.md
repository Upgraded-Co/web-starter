# Theme system

One config file, many brands. Every component on the site reads its colours, fonts, spacing, and radii from a single theme preset. Change the preset, the whole site re-skins.

## Files

```
src/data/
  theme.mjs              Active preset. Change one line here to re-skin the site.
  themes/
    _shape.mjs           Schema and comments explaining every token.
    editorial.mjs        Editorial minimalism. Warm bone bg, sage accent, sharp corners.
    warm.mjs             Cream and terracotta, serif display, soft radii.
    dark-tech.mjs        Dark canvas, electric accent, Geist type.
```

The preset values are mirrored as CSS custom properties in `src/styles/global.css`. Tailwind classes reference those vars so utilities like `bg-ink` or `text-accent` always read from the active theme.

## Switching the production theme

Edit `src/data/theme.mjs`:

```js
export const activeThemeSlug = 'warm';  // was 'editorial'
```

Commit and push. Netlify rebuilds and the live site takes on the new skin.

## Switching live in the browser (playground)

Visit `/playground` in dev mode. The top bar has a button for every preset. Click one to swap the theme instantly. The selection is saved to `localStorage` and the URL query (`?theme=slug`) so you can share a preview link.

`/playground` is excluded from the production sitemap and tagged `noindex, nofollow`, so it will not show up in search.

## Adding a new preset

1. Copy `themes/editorial.mjs` to `themes/your-brand.mjs`.
2. Change every value to your new palette, fonts, radii.
3. Mirror the colour and radius values as a `[data-theme="your-brand"]` block in `src/styles/global.css`.
4. Register it in `theme.mjs`:

```js
import yourBrand from './themes/your-brand.mjs';

export const presets = {
  editorial,
  warm,
  'dark-tech': darkTech,
  'your-brand': yourBrand,
};
```

5. Load any new Google Fonts in the preset's `fontImport` field. The `/playground` page preloads all registered imports automatically.

## Using this for client sites

This repo is a starter. For each new client build:

1. Clone the repo, rename it.
2. Update `src/data/site.ts` with the client's name, contact, address, nav, testimonials.
3. Update `src/data/services.ts` with the client's service list.
4. Copy a preset, rename it to the client's slug, adjust colours and fonts.
5. Set `activeThemeSlug` in `theme.mjs`.
6. Swap logos, favicons, OG image.
7. Push to a new Netlify site, point their domain.

Netlify Forms, Decap CMS scaffold, SEO component, LocalBusiness JSON-LD, sitemap, favicon pipeline, and blog index are all already wired up. Most of what each client needs is content and a theme.

## Notes on the legacy colour aliases

The classic colour names (`bone`, `ink`, `sage`, `fog`, `mist`, `muted`) are kept as Tailwind aliases mapped to theme vars. Existing pages inherit the active theme without a refactor. The semantic names (`bg`, `surface`, `surface-alt`, `accent`, `accent-ink`, `invert-bg`, `invert-ink`) are preferred for anything new.
