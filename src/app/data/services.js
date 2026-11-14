import { seoPages } from './seoPages';

export const servicesData = [
  ...seoPages.map((p, i) => ({
    id: i + 1,
    title: p.keyword,
    slug: p.slug,
    link: p.href,
    icon: p.icon,
    description: p.goal,
    startPrice: i === 1 || i === 4 ? '69' : i === 3 ? '—' : '69',
    features: ['Helsinki', '24/7', 'Selkeä hinta', 'Nopea lähtö'],
  })),
  {
    id: 6,
    title: 'Akkuapu Helsinki',
    slug: 'akkuapu',
    link: '/services/akkuapu',
    icon: '🔋',
    description: 'Starttiapu ja akkujen vaihto Helsingissä',
    startPrice: '39',
    features: ['Starttiapu', 'Akkujen vaihto', 'Kaikki merkit', '24/7'],
  },
];
