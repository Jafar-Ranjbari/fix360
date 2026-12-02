import AreaServicePage from '../src/app/components/AreaServicePage';
import { getAreaBySlug, areaHref } from '../src/app/data/areaPages';
import { SITE } from '../src/app/lib/site';

const area = getAreaBySlug('pasila');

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
