import AreaServicePage from '../../components/AreaServicePage';
import { getAreaBySlug, areaHref } from '../../data/areaPages';
import { SITE } from '../../lib/site';

const area = getAreaBySlug('helsinki-keskusta');

export const metadata = {
  title: area.title,
  description: area.description,
  keywords: [
    area.keyword,
    `Hinauspalvelu ${area.name}`,
    'Hinauspalvelu Helsinki',
    'Wrench24',
  ],
  alternates: { canonical: `${SITE.url}${areaHref(area.slug)}` },
  openGraph: {
    title: area.title,
    description: area.description,
    locale: SITE.locale,
    type: 'website',
    siteName: SITE.name,
    url: `${SITE.url}${areaHref(area.slug)}`,
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <AreaServicePage area={area} />;
}
