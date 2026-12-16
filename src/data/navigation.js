export const SITE_URL = '';
export const APP_URL = '';

export const DEMO_BOOKING_URL = '';

const site = (path) => `${SITE_URL}${path}`;

export const primaryLinks = [
  { label: 'Pricing', href: site('/pricing') },
  { label: 'Partners', href: site('/partners') },
  { label: 'How it works', href: site('/how-it-works') },
];

export const useCaseLinks = [
  { label: 'For Booking Agencies', href: site('/for/booking-agencies') },
  { label: 'For Management Agencies', href: site('/for/management-agencies') },
  { label: 'For Songwriters', href: site('/for/songwriters') },
  { label: 'For Record Labels', href: site('/for/record-labels') },
  { label: 'For Producers', href: site('/for/producers') },
  { label: 'For Artists', href: site('/for/artists') },
];

export const secondaryLinks = [{ label: 'Blog', href: site('/blog') }];

export const calculatorLink = {
  label: 'Free Royalty Calculator',
  href: site('/free-royalty-calculator'),
};

export const authLinks = {
  signIn: `${APP_URL}/login`,
  signUp: `${APP_URL}/signup`,
};

export const homeHref = SITE_URL ? `${SITE_URL}/` : '/';
