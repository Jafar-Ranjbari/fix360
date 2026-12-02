import { SITE } from './lib/site';
import { seoPages } from './data/seoPages';
import {
  HELSINKI_SERVICE_PATHS,
  HELSINKI_AREA_PATHS,
} from './data/allServicePaths';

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
  const byUrl = new Map();

  const add = (route) => {
    // Never include old Maragheh / Iran routes
    if (
      /maragheh|emdad|jeraghil|yedak|saipa|bonab|hashtrood|miyaneh|bostan|tabriz|sarcham/i.test(
        route.url
      )
    ) {
      return;
    }
    byUrl.set(route.url, route);
  };

  // Static pages
  add(entry('/', { changeFrequency: 'daily', priority: 1.0 }));
  add(entry('/about', { changeFrequency: 'monthly', priority: 0.7 }));
  add(entry('/contact', { changeFrequency: 'monthly', priority: 0.7 }));

  // SEO service pages (from seoPages + explicit list)
  for (const p of seoPages) {
    add(
      entry(p.href, {
        changeFrequency: 'weekly',
        priority: p.priority === 1 ? 1.0 : Math.max(0.8, 1 - p.priority * 0.02),
      })
    );
  }
  for (const path of HELSINKI_SERVICE_PATHS) {
    add(entry(path, { changeFrequency: 'weekly', priority: 0.9 }));
  }

  // Area pages
  for (const path of HELSINKI_AREA_PATHS) {
    add(entry(path, { changeFrequency: 'weekly', priority: 0.85 }));
  }

  return Array.from(byUrl.values()).sort((a, b) => a.url.localeCompare(b.url));
}
