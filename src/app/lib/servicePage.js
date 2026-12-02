import { SITE } from './site';
import { getSeoPageBySlug } from '../data/seoPages';

/** Same metadata shape as services/hinauspalvelu-helsinki-hinta/page.jsx */
export function buildServiceMetadata(page, keywords = []) {
  return {
    title: page.title,
    description: page.description,
    keywords: keywords.length
      ? keywords
      : [page.keyword, 'Hinauspalvelu Helsinki', 'Wrench24'],
    alternates: { canonical: `${SITE.url}${page.href}` },
    openGraph: {
      title: page.title,
      description: page.description,
      locale: SITE.locale,
      type: 'website',
      siteName: SITE.name,
      url: `${SITE.url}${page.href}`,
    },
    robots: { index: true, follow: true },
  };
}

export function resolveServicePage(slug) {
  const page = getSeoPageBySlug(slug);
  if (!page) throw new Error(`Missing seoPages entry: ${slug}`);
  return page;
}
