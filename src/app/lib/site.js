// Central brand & locale — FIX360 Helsinki
// Production canonical host is wrench24.com (fix360.com SSL is down).
const DEFAULT_URL = 'https://www.wrench24.com';

function resolveSiteUrl() {
  const fromEnv = (process.env.NEXT_PUBLIC_BASE_URL || '').trim().replace(/\/$/, '');
  if (!fromEnv) return DEFAULT_URL;
  // Ignore stale env pointing at the old/broken fix360 domain.
  if (/fix360\.com$/i.test(fromEnv.replace(/^https?:\/\//, '').split('/')[0])) {
    return DEFAULT_URL;
  }
  return fromEnv;
}

export const SITE = {
  name: 'FIX360',
  legalName: 'FIX360 Oy',
  siteTitle: 'Hinauspalvelu Helsinki',
  tagline: 'Hinauspalvelu Helsinki 24/7',
  phone: '',
  phoneDisplay: '',
  email: 'info@fix360.com',
  url: resolveSiteUrl(),
  locale: 'fi_FI',
  lang: 'fi',
  dir: 'ltr',
  country: 'FI',
  countryName: 'Suomi',
  primaryCity: 'Helsinki',
  primaryRegion: 'Uusimaa',
  address: 'Helsinki',
  lat: '60.1699',
  lng: '24.9384',
};
