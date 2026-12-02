/**
 * Kaikki Wrench24 Helsinki -reitit sivukarttaan.
 * Pidä synkassa src/app/services page.jsx-tiedostojen kanssa.
 */

/** SEO-palvelusivut */
export const HELSINKI_SERVICE_PATHS = [
  '/services/hinauspalvelu-helsinki',
  '/services/hinauspalvelu-helsinki-hinta',
  '/services/auton-hinauspalvelu-helsinki',
  '/services/halvin-hinaus-helsinki',
  '/services/hinauspalvelu-hinta',
  '/services/tiepalvelu-helsinki',
  '/services/24h-hinaus-helsinki',
  '/services/auton-hinaus-helsinki',
  '/services/akkuapu-helsinki',
];

/** Aluesivut */
export const HELSINKI_AREA_PATHS = [
  '/services/hinauspalvelu-helsinki-keskusta',
  '/services/hinauspalvelu-kamppi',
  '/services/hinauspalvelu-kallio',
  '/services/hinauspalvelu-toolo',
  '/services/hinauspalvelu-pasila',
  '/services/hinauspalvelu-lauttasaari',
  '/services/hinauspalvelu-kalasatama',
  '/services/hinauspalvelu-malmi',
  '/services/hinauspalvelu-herttoniemi',
  '/services/hinauspalvelu-vuosaari',
];

export const ALL_STATIC_SERVICE_PATHS = [
  ...HELSINKI_SERVICE_PATHS,
  ...HELSINKI_AREA_PATHS,
];
