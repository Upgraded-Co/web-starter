# web-starter

Astro + Tailwind starter for small business websites. Ships with a swappable theme system, Netlify Forms, a Decap CMS scaffold, SEO wiring, a sitemap, a LocalBusiness JSON-LD template, and a blog. Clone it, change the theme, rewrite the copy, ship.

## Stack

- [Astro 5](https://astro.build) for static site generation
- [Tailwind CSS](https://tailwindcss.com) with tokens driven by CSS custom properties
- [Decap CMS](https://decapcms.org) (git-based) for blog editing
- [Netlify Forms](https://docs.netlify.com/forms/setup/) for contact and quote enquiries
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) for sitemap generation

## Local development

```bash
npm install
npm run dev        # dev server on http://localhost:4321
npm run build      # production build to ./dist
npm run preview    # preview the production build
```

Requires Node 20 or later.

## Project structure

```
src/
  components/        Shared UI (Navbar, Footer, SEO, Section, ServiceCard, etc.)
  content/
    blog/            Markdown blog posts
  data/
    site.ts          Site-wide config (brand name, contact, nav, footer, testimonials)
    services.ts      Services shown on the home page and the /services index
    locations.ts     Optional location list for /serviced/<slug> landing pages
    theme.mjs        Selects the active theme preset
    themes/          Theme presets (editorial, warm, dark-tech) + README
  layouts/           Page layouts
  pages/             Route files
    blog/            /blog index + /blog/<slug> post template
    service/         Six service detail pages
    serviced/        /serviced/<slug> location-specific landing page template
    upgraded-services/  Legacy redirect stubs, see "Cleanup after cloning" below
    playground.astro    Design system reference page, noindexed, sitemap-excluded
  styles/
    global.css       Tailwind entry + theme tokens as CSS variables
public/
  admin/             Decap CMS admin (config.yml, index.html)
  favicon/           Favicon set + webmanifest
  __forms.html       Hidden form registrations for Netlify detection at build time
  _redirects         Netlify redirect rules (placeholder)
  robots.txt
astro.config.mjs     Astro + Tailwind + sitemap config. Update the `site` URL before deploy.
netlify.toml         Build command, Node version, security headers.
```

## The theme system

Every colour, font, radius, and spacing value lives in a single preset file. Change the preset, the whole site re-skins. See `src/data/themes/README.md` for the full guide, but the short version:

- Presets live in `src/data/themes/*.mjs` and are registered in `src/data/theme.mjs`.
- `src/styles/global.css` mirrors each preset as a `[data-theme="slug"]` block of CSS custom properties.
- Tailwind utilities (`bg-bg`, `text-accent`, `border-mist`, etc.) read from those properties.
- Visit `/playground` in dev to swap presets live and see every component, heading, and section respond.

Three presets ship with the starter: `editorial` (warm bone, sage accent, sharp), `warm` (cream, terracotta, serif, soft radii), and `dark-tech` (dark canvas, electric accent, Geist type).

## Using this for a new client site

1. Clone the repo. Rename the folder and the `name` field in `package.json`.
2. Update `src/data/site.ts` with the brand name, contact, address, nav, footer, testimonials.
3. Update `src/data/services.ts` with the real services. Rename the six `src/pages/service/*.astro` files and the matching `slug` fields so URLs are meaningful.
4. Pick or author a theme in `src/data/themes/`. Set `activeThemeSlug` in `src/data/theme.mjs`.
5. Swap logos, favicons (`public/favicon/`), and the OG image (`public/og-default.jpg`, 2400 x 1260).
6. Update `astro.config.mjs` with the production `site:` URL.
7. Update `public/robots.txt` with the production sitemap URL.
8. Update `public/admin/config.yml` (`site_url`, `display_url`, `logo_url`) for Decap.
9. Walk through the page copy: `src/pages/index.astro`, `about.astro`, `services.astro`, `contact-us.astro`, `faq-web-design-seo.astro`, `project-estimate.astro`.

## Cleanup after cloning

Two folders in this starter exist only as scaffolding. Delete them in the new repo:

- `src/pages/upgraded-services/` — legacy redirect stubs. Delete the whole folder.
- `src/pages/service/<legacy-slug>.astro` for the six original slugs (`website-optimisation-seo-foundations`, `integrations-smart-features`, `website-design-build`, `ongoing-website-partnership`, `full-website-partnership`, `strategy-digital-advice`). Delete these six files. Keep `service-one.astro` through `service-six.astro` and rename them to match the real services.

## Deploy to Netlify

1. Push the repo to GitHub.
2. In Netlify, **Add new site → Import an existing project** and pick the repo.
3. Netlify auto-detects Astro (build command `npm run build`, publish directory `dist`). The `netlify.toml` in the repo confirms these.
4. **Set the custom domain** when ready and point DNS.
5. **Enable Netlify Forms** (on by default). Check Site settings → Forms to confirm submissions arrive.
6. **Enable Netlify Identity + Git Gateway** if you want the CMS:
   - Site settings → Identity → Enable Identity
   - Registration preferences → Invite only
   - Invite yourself, accept the invite
   - Services → Git Gateway → Enable Git Gateway
   - Visit `/admin/` on the deployed site to log in and edit blog posts.

## Content editing

### Blog posts

In the browser via `/admin/` after Identity is set up, or in the repo by adding a `.md` file under `src/content/blog/` using the schema in `src/content.config.ts`. A draft sample post ships with the starter at `src/content/blog/welcome-to-the-upgraded-blog.md`. Delete or replace it.

### Location landing pages

`src/data/locations.ts` ships empty. Add entries and the template at `src/pages/serviced/[slug].astro` renders a page per entry with LocalBusiness JSON-LD. Useful for service area targeting.

### Services

`src/data/services.ts` is the single source of truth. The home page and `/services` read from it.

### Site-wide config

`src/data/site.ts`. Brand name, tagline, contact info, hours, nav, footer, testimonials, social links.

## Notes

- Two naming systems coexist in `tailwind.config.mjs`: semantic names (`bg`, `surface`, `surface-alt`, `accent`, `accent-ink`, `invert-bg`, `invert-ink`) and legacy aliases (`bone`, `ink`, `sage`, `fog`, `mist`, `muted`) mapped to the same theme vars. Both work. New code should use the semantic names.
- `/playground` is marked `noindex, nofollow` and excluded from the sitemap. Leave it in production; it is handy for picking a theme on a live deploy.
- Forms are wired via `public/__forms.html` for Netlify's build-time detection plus `data-netlify="true"` on the rendered form element. Keep the two in sync if you change field names.

## Before launch

- [ ] Set the production domain and SSL in Netlify
- [ ] Configure email notifications for form submissions in Netlify
- [ ] Confirm the OG image (`public/og-default.jpg`) is in place
- [ ] Add analytics if you want it (Plausible, GA4, etc.)
- [ ] Review the page copy top to bottom
