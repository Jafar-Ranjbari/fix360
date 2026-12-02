import { notFound } from 'next/navigation';
import AreaServicePage from '../../components/AreaServicePage';
import { areaPages, getAreaBySlug, areaHref } from '../../data/areaPages';
import { SITE } from '../../lib/site';

export function generateStaticParams() {
  return areaPages.map((a) => ({ slug: `hinauspalvelu-${a.slug}` }));
}

function resolveArea(slugParam) {
  if (!slugParam?.startsWith('hinauspalvelu-')) return null;
  const areaSlug = slugParam.replace(/^hinauspalvelu-/, '');
  return getAreaBySlug(areaSlug);
}

export function generateMetadata({ params }) {
  const area = resolveArea(params.slug);
  if (!area) return { title: 'Sivua ei löytynyt' };

  return {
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
}

export default function Page({ params }) {
  const area = resolveArea(params.slug);
  if (!area) notFound();
  return <AreaServicePage area={area} />;
}
