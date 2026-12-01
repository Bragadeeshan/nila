/**
 * Site-wide settings: business details, navigation and links.
 * Change details here once and every page picks them up.
 *
 * Values in [square brackets] are placeholders waiting on the client.
 * Do not invent real-looking details; leave the placeholder until supplied.
 */

export const site = {
  name: 'Nila Financial Services',
  shortName: 'Nila',
  tagline: 'Guiding You Home',
  description:
    'Clear, honest and personalised mortgage advice for Kiwis across New Zealand. Based in Auckland.',
  locale: 'en-NZ',

  /**
   * Launch switch. While false, every page tells search engines not to index it,
   * so placeholder text can never end up in Google. Set to true on launch day
   * once all [placeholders] are replaced and compliance pages are approved.
   */
  launched: false,

  contact: {
    phone: '[Phone number]',
    email: '[Email address]',
    address: '[Office address], Auckland',
  },

  /** External booking app (Calendly or similar). Opens in a new tab; never embedded, to keep pages fast. */
  bookingUrl: '[Booking link]',

  compliance: {
    fspNumber: '[FSPR number]',
    disputeScheme: '[Dispute resolution scheme name]',
  },

  social: {
    facebook: '[Facebook URL]',
    instagram: '[Instagram URL]',
    linkedin: '[LinkedIn URL]',
  },
} as const;

/** Adviser profile (About section and homepage). Placeholders until the client supplies details. */
export const adviser = {
  name: '[Adviser name]',
  role: 'Mortgage Adviser, Nila Financial Services',
  intro: '[A short introduction from the adviser: background, experience and why they started Nila.]',
  qualification: '[Qualification]',
  languages: '[Languages spoken]',
  /** How Nila is paid. MUST be written or reviewed by a compliance professional. */
  howPaid:
    '[Draft for compliance review: a plain explanation of how Nila is paid, for example commission from the lender, and any fees or conditions that may apply.]',
} as const;

/**
 * Lenders Nila works with, in the order to show them. The first 8 appear on
 * the homepage; the full list is on the About page.
 * Source: owner confirmed 2026-11-24 that Nila's panel matches the Kiwi Adviser
 * Network lending panel (34 lenders). ADVISER TO SIGN OFF THIS LIST BEFORE LAUNCH;
 * panels change, so re-check it when guides are reviewed.
 * `logo` is a file name in src/assets/lenders/ without the extension
 * (any of png, svg, webp, avif, jpg works). Missing logo = name tile.
 */
export const lenders: { name: string; logo?: string }[] = [
  { name: 'ANZ', logo: 'anz' },
  { name: 'ASB', logo: 'asb' },
  { name: 'BNZ', logo: 'bnz' },
  { name: 'Westpac', logo: 'westpac' },
  { name: 'Kiwibank', logo: 'kiwibank' },
  { name: 'The Co-operative Bank', logo: 'cooperative-bank' },
  { name: 'TSB Bank', logo: 'tsb' },
  { name: 'SBS', logo: 'sbs' },
  { name: 'ASAP Finance', logo: 'asap-finance' },
  { name: 'Avanti Finance', logo: 'avanti-finance' },
  { name: 'Basecorp Finance', logo: 'basecorp-finance' },
  { name: 'Bizcap', logo: 'bizcap' },
  { name: 'CFML', logo: 'cfml' },
  // The downloaded bank-of-china file shows the ICBC logo, so it isn't used. Name tile until a
  // correct Bank of China logo is supplied (client to confirm: Bank of China, ICBC, or both).
  { name: 'Bank of China' },
  { name: 'Bluestone Home Loans', logo: 'bluestone' },
  { name: 'China Construction Bank', logo: 'china-construction-bank' },
  { name: 'Cressida Capital', logo: 'cressida-capital' },
  { name: 'DBR', logo: 'dbr' },
  { name: 'Finbase', logo: 'finbase' },
  { name: 'First Mortgage Trust', logo: 'first-mortgage-trust' },
  { name: 'Funding Partners', logo: 'funding-partners' },
  { name: 'Heartland Bank', logo: 'heartland-bank' },
  { name: 'Liberty', logo: 'liberty' },
  { name: 'Pepper Money', logo: 'pepper-money' },
  { name: 'Plus Finance', logo: 'plus-finance' },
  { name: 'Prospa', logo: 'prospa' },
  { name: 'Resimac', logo: 'resimac' },
  { name: 'AIA Go Home Loans', logo: 'aia-go-home-loans' },
  { name: 'Pallas Capital', logo: 'pallas-capital' },
  { name: 'Southern Cross Partners', logo: 'southern-cross-partners' },
  { name: 'Unity', logo: 'unity' },
  { name: 'Lendr', logo: 'lendr' },
  { name: 'ScotPac', logo: 'scotpac' },
  { name: 'Xceda', logo: 'xceda' },
];

/** True while a value is still a [placeholder] waiting on the client. */
export function isPlaceholder(value: string): boolean {
  return value.trim().startsWith('[');
}

/**
 * Where "Book a free chat" buttons go.
 * Until the real booking-app link is supplied, they fall back to the contact page
 * so no button ever points at a broken link.
 */
export const booking = {
  href: isPlaceholder(site.bookingUrl) ? '/contact/' : site.bookingUrl,
  external: !isPlaceholder(site.bookingUrl),
};

/**
 * Mortgage calculator settings.
 * exampleRate is only a starting example; visitors are told to enter their own.
 * Set 2026-11-24 as a round figure near the Reserve Bank's published averages
 * for new mortgages (Sept 2026: 1-year fixed 4.82%, floating 5.90%; RBNZ series B30).
 * Review it every few months, or when rates move noticeably.
 */
export const calculator = {
  exampleRate: 5.0,
  exampleRateChecked: '2026-11-24',
  defaultPrice: 750000,
  defaultDeposit: 150000,
  defaultTermYears: 30,
};

/** FAQ topics, in the order they appear on the FAQ page. */
export const faqTopics = ['first-homes', 'borrowing', 'rates', 'working-with-nila'] as const;

/** Heading shown for each FAQ topic. */
export const faqTopicLabels: Record<(typeof faqTopics)[number], string> = {
  'first-homes': 'Buying your first home',
  borrowing: 'Borrowing and applying',
  rates: 'Rates and refixing',
  'working-with-nila': 'Working with Nila',
};

/** Main navigation, in order (from the website guide). */
export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About Nila', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Contact', href: '/contact/' },
] as const;

/** Footer legal links (content to be written or reviewed by a compliance professional). */
export const legalNav = [
  { label: 'Disclosures', href: '/disclosures/' },
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Complaints', href: '/complaints/' },
] as const;
