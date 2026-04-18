/**
 * Services list.
 *
 * Each service renders as a card on the home page and (if `href` points at a
 * page under /service/) links through to a detail page in that folder. Rename
 * the folder to match your site's URL structure if you prefer a different
 * prefix, and keep each service's `href` in sync with its file name.
 *
 * The starter ships with six placeholder services so you can see how the grid
 * looks when populated. Delete, rename, or replace freely. Whatever you keep
 * here should have a matching .astro file under src/pages/service/.
 */

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  bestFor: string;
  price?: string;
  href: string;
}

export const services: Service[] = [
  {
    slug: 'service-one',
    title: 'Service One',
    tagline: 'A short line that captures the value of this service.',
    description:
      'Two or three sentences describing what this service covers, how it works, and the outcome for the client.',
    bestFor:
      'The kind of client this service is built for. Lead with the pain point or situation, not the deliverable.',
    price: 'From $0',
    href: '/service/service-one/',
  },
  {
    slug: 'service-two',
    title: 'Service Two',
    tagline: 'A second short line, different angle.',
    description:
      'Short description of the second offering. Match the tone and structure of the others to keep the cards visually consistent.',
    bestFor: 'The ideal client for this offering.',
    href: '/service/service-two/',
  },
  {
    slug: 'service-three',
    title: 'Service Three',
    tagline: 'Tagline for the third service.',
    description:
      'Short description. Remove, rename, or add services freely. The home page and /services index read from this array automatically.',
    bestFor: 'Ideal client for this service.',
    price: 'From $0',
    href: '/service/service-three/',
  },
  {
    slug: 'service-four',
    title: 'Service Four',
    tagline: 'Tagline for an ongoing or retainer-style service.',
    description:
      'Short description of a recurring engagement: monthly cadence, scope, and typical outcomes.',
    bestFor: 'Clients who see their website as a long-term asset.',
    price: 'From $0 / month',
    href: '/service/service-four/',
  },
  {
    slug: 'service-five',
    title: 'Service Five',
    tagline: 'A flagship offering that bundles several services together.',
    description:
      'A short description of the full partnership. Good for clients who want one contact and one bill instead of juggling agencies.',
    bestFor: 'Founders who want everything handled end-to-end.',
    price: 'From $0 + ongoing',
    href: '/service/service-five/',
  },
  {
    slug: 'service-six',
    title: 'Service Six',
    tagline: 'A short, advisory engagement.',
    description:
      'Short description of a strategy or advisory offering. Usually a fixed-fee piece of work that leaves the client with a plan.',
    bestFor: 'Teams who need direction before investing further.',
    href: '/service/service-six/',
  },
];
