import { SITE } from './lib/site';
import { seoPages } from './data/seoPages';
import { areaPages, areaHref } from './data/areaPages';
import { HELSINKI_SERVICE_PATHS } from './data/allServicePaths';

const STATIC_LASTMOD = new Date().toISOString().split('T')[0];

function entry(path, { changeFrequency = 'weekly', priority = 0.8 } = {}) {
  const base = SITE.url.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return {
    url: `${base}${normalized === '/' ? '/' : normalized}`,
    lastModified: STATIC_LASTMOD,
    changeFrequency,
    priority,
  };
}

export default function sitemap() {
  const staticRoutes = [
    entry('/', { changeFrequency: 'daily', priority: 1.0 }),
    entry('/about', { changeFrequency: 'monthly', priority: 0.7 }),
    entry('/contact', { changeFrequency: 'monthly', priority: 0.7 }),
  ];

  // Helsinki SEO-palvelut
  const seoServiceRoutes = seoPages.map((p) =>
    entry(p.href, {
      changeFrequency: 'weekly',
      priority: p.priority === 1 ? 1.0 : Math.max(0.85, 1 - p.priority * 0.02),
    })
  );

  // Varmista kaikki Helsinki-palvelupolut (jos jokin puuttuu seoPagesista)
  const seoHrefs = new Set(seoPages.map((p) => p.href));
  const extraHelsinkiRoutes = HELSINKI_SERVICE_PATHS.filter(
    (path) => !seoHrefs.has(path)
  ).map((path) =>
    entry(path, {
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  );

  // Helsinki-alueet
  const areaRoutes = areaPages.map((a) =>
    entry(areaHref(a.slug), {
      changeFrequency: 'weekly',
      priority: 0.85,
    })
  );

  const byUrl = new Map();
  for (const route of [
    ...staticRoutes,
    ...seoServiceRoutes,
    ...extraHelsinkiRoutes,
    ...areaRoutes,
  ]) {
    // Älä sisällytä Maragheh / Iran -reittejä
    if (/maragheh|emdad|jeraghil|yedak|saipa|bonab|hashtrood|miyaneh|bostan|tabriz|sarcham/i.test(route.url)) {
      continue;
    }
    byUrl.set(route.url, route);
  }

  return Array.from(byUrl.values()).sort((a, b) => a.url.localeCompare(b.url));
}
