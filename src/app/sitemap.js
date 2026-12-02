import { SITE } from './lib/site';
import { seoPages } from './data/seoPages';
import { areaPages, areaHref } from './data/areaPages';

const STATIC_LASTMOD = new Date().toISOString().split('T')[0];

export default function sitemap() {
  const base = SITE.url.replace(/\/$/, '');

  const serviceRoutes = seoPages.map((p) => ({
    url: `${base}${p.href}`,
    lastModified: STATIC_LASTMOD,
    changeFrequency: 'weekly',
    priority: p.priority === 1 ? 1.0 : 0.9,
  }));

  const areaRoutes = areaPages.map((a) => ({
    url: `${base}${areaHref(a.slug)}`,
    lastModified: STATIC_LASTMOD,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const staticRoutes = [
    {
      url: `${base}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${base}/about`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/contact`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes];
}
