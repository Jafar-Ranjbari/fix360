// Central brand & locale — Wrench24 Helsinki
// Canonical production host: https://www.wrench24.com
const DEFAULT_URL = 'https://www.wrench24.com';

function resolveSiteUrl() {
  const fromEnv = (process.env.NEXT_PUBLIC_BASE_URL || '').trim().replace(/\/$/, '');
  if (!fromEnv) return DEFAULT_URL;
  // Ignore stale env pointing at the old fix360 domain.
  const host = fromEnv.replace(/^https?:\/\//, '').split('/')[0];
  if (/fix360\.com$/i.test(host)) return DEFAULT_URL;
  return fromEnv;
}

export const SITE = {
  name: 'Wrench24',
  legalName: 'Wrench24 Oy',
  siteTitle: 'Hinauspalvelu Helsinki',
  tagline: 'Hinauspalvelu Helsinki 24/7',
  phone: '',
  phoneDisplay: '',
  email: 'info@wrench24.com',
  url: resolveSiteUrl(),
  host: 'www.wrench24.com',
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
