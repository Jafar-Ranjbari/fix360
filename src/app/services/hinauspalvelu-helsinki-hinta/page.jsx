import SeoKeywordPage from '../../components/SeoKeywordPage';
import { seoPages } from '../../data/seoPages';
import { SITE } from '../../lib/site';

const page = seoPages.find((p) => p.slug === 'hinauspalvelu-helsinki-hinta');

export const metadata = {
  title: page.title,
  description: page.description,
  keywords: [
    'Hinauspalvelu Helsinki hinta',
    'hinaus hinta Helsinki',
    'hinauspalvelu hinnasto',
    'Wrench24',
  ],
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

export default function Page() {
  return <SeoKeywordPage page={page} />;
}
