/**
 * Location pages (optional).
 *
 * The dynamic route src/pages/serviced/[slug].astro generates one SEO landing
 * page per entry here. Useful for local-service businesses that want to rank
 * in multiple suburbs without handwriting a page each.
 *
 * Leave this array empty if the client doesn’t need location pages, or
 * fill it in for each city/suburb you want to target. The [slug].astro page
 * reads `city`, `cityPossessive`, `state` and renders a templated landing
 * page using those values.
 */

export interface Location {
  slug: string;
  city: string;
  cityPossessive?: string;
  state: 'QLD' | 'NSW' | 'VIC' | 'SA' | 'WA' | 'TAS' | 'ACT' | 'NT';
  region?: string;
}

// Helper for copy that uses possessive forms (e.g. "Gold Coast's")
function poss(city: string): string {
  return city.endsWith('s') ? `${city}'` : `${city}'s`;
}

const raw: Array<Omit<Location, 'cityPossessive'>> = [
  // Example entry. Remove, add, or replace as needed.
  // { slug: 'gold-coast', city: 'Gold Coast', state: 'QLD' },
];

export const locations: Location[] = raw.map((l) => ({
  ...l,
  cityPossessive: poss(l.city),
}));

export function findLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
