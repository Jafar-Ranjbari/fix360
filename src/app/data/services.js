import { seoPages } from './seoPages';

/** Kortit ServicesGridiin — Helsinki SEO-sivut */
export const servicesData = seoPages.map((p, i) => ({
  id: i + 1,
  title: p.keyword,
  slug: p.slug,
  link: p.href,
  icon: p.icon,
  description: p.goal,
  startPrice: p.slug.includes('hinta') || p.slug.includes('halvin') ? '69' : '—',
  features: ['Helsinki', 'Selkeä hinta', 'Pyydä tarjous'],
}));
