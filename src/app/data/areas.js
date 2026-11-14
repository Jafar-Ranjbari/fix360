import { areaPages, areaHref } from './areaPages';

export const servicesData = areaPages.map((area, i) => ({
  id: i + 1,
  fromCity: 'Helsinki',
  toCity: area.name,
  title: `Hinauspalvelu ${area.name}`,
  slug: area.slug,
  href: areaHref(area.slug),
  distance: area.distance,
  duration: area.duration,
  price: area.priceFrom,
  description: area.description,
}));
