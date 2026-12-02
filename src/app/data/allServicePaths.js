/**
 * Kaikki olemassa olevat /services reitit (ei dynaaminen [slug]).
 * Pidä synkassa src/app/services page.jsx-tiedostojen kanssa.
 */
export const HELSINKI_SERVICE_PATHS = [
  '/services/hinauspalvelu-helsinki',
  '/services/hinauspalvelu-helsinki-hinta',
  '/services/auton-hinauspalvelu-helsinki',
  '/services/halvin-hinaus-helsinki',
  '/services/hinauspalvelu-hinta',
];

export const OTHER_SERVICE_PATHS = [
  '/services/emdad-khodro-maragheh',
  '/services/emdad-khodro-maragheh-bonab',
  '/services/emdad-phone-maragheh',
  '/services/jeraghil-maragheh',
  '/services/yedak-kesh-maragheh',
  '/services/saipa-maragheh',
  '/services/maragheh-city',
  '/services/maragheh-tabriz',
  '/services/maragheh-tehran',
  '/services/maragheh-zanjan',
  '/services/maragheh-mianeh',
  '/services/maragheh-bostanabad',
];

export const ALL_STATIC_SERVICE_PATHS = [
  ...HELSINKI_SERVICE_PATHS,
  ...OTHER_SERVICE_PATHS,
];
