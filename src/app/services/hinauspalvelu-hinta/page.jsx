import SeoKeywordPage from '../../components/SeoKeywordPage';
import { seoPages } from '../../data/seoPages';
import { SITE } from '../../lib/site';

const page = seoPages.find((p) => p.slug === 'hinauspalvelu-hinta');

export const metadata = {
  title: page.title,
  description: page.description,
  keywords: [
    'Hinauspalvelu hinta',
    'hinaus hinnasto',
    'mitä hinaus maksaa',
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
