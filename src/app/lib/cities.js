import { SITE } from './site';

/** Palvelualueet — Helsinki (ensisijaiset kaupunginosat) */
export const helsinkiAreas = [
  'Helsinki Keskusta',
  'Kamppi',
  'Kallio',
  'Töölö',
  'Pasila',
  'Lauttasaari',
  'Kalasatama',
  'Malmi',
  'Herttoniemi',
  'Vuosaari',
];

export const city = {
  name: SITE.primaryCity,
  slug: 'helsinki',
  phone: SITE.phone,
  region: SITE.primaryRegion,
  country: SITE.countryName,
  coverageAreas: helsinkiAreas,
};

/** Alias for components that used district groups */
export const helsinkiDistricts = helsinkiAreas.map((name) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  areas: [name],
}));

export const finlandRegions = [
  {
    id: 'uusimaa',
    name: 'Uusimaa',
    cities: ['Helsinki', 'Espoo', 'Vantaa'],
  },
];
