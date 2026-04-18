/**
 * Site configuration — the single source of truth for studio/client details.
 *
 * Swap everything in this file when using the starter for a new client.
 * Pair this with src/data/services.ts and src/data/theme.mjs.
 */

export const site = {
  name: 'Studio Name',
  legalName: 'Studio Name Pty Ltd',
  url: 'https://www.example.com',
  tagline: 'A short, memorable line about what you do.',
  description:
    'One or two sentences describing the studio, its focus, and the kind of client it serves best. Keep it under 160 characters for the default meta description.',
  founder: 'Founder Name',
  email: 'hello@example.com',
  phone: '04xx xxx xxx',
  address: {
    street: 'Street Address',
    suburb: 'Suburb',
    state: 'QLD',
    postcode: '0000',
    country: 'AU',
  },
  hours: 'Mon to Fri, 9am to 5pm',
  areaServed: ['City', 'Region', 'Country'],
  googleReviewUrl: '',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact-us' },
  ],
  footer: {
    site: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
    ],
    actions: [
      { label: 'Contact', href: '/contact-us' },
      { label: 'Get a quote', href: '/project-estimate' },
      { label: 'Blog', href: '/blog' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms and Conditions', href: '/terms-and-conditions' },
      { label: 'Accessibility Statement', href: '/accessibility-statement' },
    ],
  },
  testimonials: [
    {
      quote:
        'Short, specific testimonial in the client’s own voice. Avoid generic praise. Lead with the result or the feeling, then back it up with a detail.',
      name: 'Client Name',
      role: 'Role',
      company: 'Company',
    },
    {
      quote:
        'A second testimonial that speaks to a different angle of the work. Use real quotes once you have them. Keep each one under about sixty words.',
      name: 'Client Name',
      role: 'Role',
      company: 'Company',
    },
    {
      quote:
        'A third testimonial to round out the set. Three is usually enough for the home page. Remove or add entries here and the home slider updates automatically.',
      name: 'Client Name',
      role: 'Role',
      company: 'Company',
    },
  ],
};

export type Site = typeof site;
