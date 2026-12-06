/**
 * Site-wide constants and helpers.
 * Pages read brand data from here instead of hard-coding it.
 */
export const SITE = {
  url: 'https://dchemi.com',
  origin: 'https://dchemi.com',
  name: 'DCHEMI',
  /** Spellings Google may see in the wild; the site name it shows comes from `name`. */
  alternateName: ['Dchemi', 'Dchemi Peptides', 'Dchemi Research Peptides'],
  tagline: 'Research-Grade Peptides, Supplied by the Kit',
  legalName: 'Shandong Vicory Biotechnology Co., Ltd.',
  email: 'info@dchemi.com',
  /** Inbox that receives RFQ form submissions (kept separate from the general info address). */
  rfqEmail: 'dchemi@126.com',
  phone: '+86 15725127839',
  phoneHref: 'tel:+8615725127839',
  whatsapp: 'https://wa.me/8615725127839',
  logo: '/images/logo.png',
  /** Header / footer mark: 80 px, covers a 40 px display at 2x. */
  logoSmall: '/images/logo-80.png',
  /** Default social card, 1.91:1, used when a page has no specific image. */
  brandOg: '/images/brand-1200x630.png',
  logoWidth: 512,
  logoHeight: 512,
  addressCountry: 'CN',
  addressRegion: 'Shandong',
  addressLocality: 'Jinan',
  addressStreet: 'Building 5, Xinfeng Biology City, High-tech Zone',
  fullAddress: 'Building 5, Xinfeng Biology City, High-tech Zone, Jinan, Shandong, China',
  /** Optional: fill in once confirmed (Jinan High-tech Zone is 250101). */
  postalCode: '',
  ruo: 'For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.',
  ruoShort: 'Research use only. Not for human or veterinary use.',
  established: '2016',
  /**
   * Verified official profiles (Organization.sameAs).
   * Only real accounts; add LinkedIn / YouTube / GitHub URLs once available.
   */
  facebook: 'https://www.facebook.com/people/Shandong-Vicory-Biotechnology-Co-Ltd/61597245145762',
  linkedin: 'https://www.linkedin.com/company/dchemi/',
  youtube: 'https://www.youtube.com/channel/UCxWQjKzY7p56z7-YdTDAceg',
  social: [
    'https://www.facebook.com/people/Shandong-Vicory-Biotechnology-Co-Ltd/61597245145762',
    'https://www.linkedin.com/company/dchemi/',
    'https://www.youtube.com/channel/UCxWQjKzY7p56z7-YdTDAceg',
  ] as string[],
  currency: 'USD',
  priceUnit: 'Kit (10 vials)',
  fxFilename: 'dchemi-price-list-2026.csv',
} as const;

export const NAV = [
  { href: '/products', label: 'Catalogue' },
  { href: '/peptides/glp1-metabolic', label: 'Metabolic' },
  { href: '/peptides/repair-recovery', label: 'Repair' },
  { href: '/compare', label: 'Compare' },
  { href: '/peppedia', label: 'PepPedia' },
  { href: '/about-compliance', label: 'About' },
] as const;

export function money(value: number | null | undefined, currency = 'USD'): string {
  if (value == null || Number.isNaN(Number(value))) return 'RFQ';
  const symbol = currency === 'USD' ? '$' : '';
  return `${symbol}${Number(value).toFixed(2)}`;
}

export function abs(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function kitLabel(vials = 10): string {
  return `${vials} vials/kit`;
}

/** Single RFQ email subject used everywhere */
export function rfqSubject(extra?: string): string {
  return `B2B RFQ — Dchemi${extra ? ` — ${extra}` : ''}`;
}

/** Safe JSON-LD serialisation (no </script> injection, readable output) */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
