import ServicesGrid from './components/ServicesGrid';
import AreasGrid from './components/AreasGrid';
import HeroSection from './components/HeroSection';
import Testimonials from './components/Testimonials';
import pageData from './data/dataMainPage.json';
import FaqSection from './components/FaqSection';
import ContentIndex from './components/ContentIndex';
import { buildSchema } from './lib/schema';
import { SITE } from './lib/site';
import { seoPages } from './data/seoPages';
import { areaPages, areaHref } from './data/areaPages';
import Link from 'next/link';

import WhyNeedSection from "./components/WhyNeedSection";
import CommonSituations from "./components/CommonSituations";
import ProcessTimeline from "./components/ProcessTimeline";
import EmergencyChecklist from "./components/EmergencyChecklist";
import BeforeAfter from "./components/BeforeAfter";
import ArrivalTime from "./components/ArrivalTime";
import ServiceComparison from "./components/ServiceComparison";
import TrustSection from "./components/TrustSection";
import StatisticsSection from "./components/StatisticsSection";
import RecentJobs from "./components/RecentJobs";
import RequestForm from "./components/RequestForm";
import EmergencyCTA from "./components/EmergencyCTA";

const service = {
  name: 'Hinauspalvelu Helsinki',
  slug: 'hinauspalvelu-helsinki',
  title: 'Hinauspalvelu Helsinki | Wrench24',
  heroImg: '/images/fix360-hero-banner.webp',
  ogImg: '/images/fix360-hero-banner.webp',
  offers: [
    'Hinauspalvelu Helsinki',
    'Auton hinauspalvelu Helsinki',
    'Hinauspalvelu Helsinki hinta',
  ],
};

export const metadata = {
  title: service.title,
  description:
    'Hinauspalvelu Helsinki — Wrench24. Nopea hinaus 24/7 Kampissa, Kalliossa, Pasilassa, Itäkeskuksessa, Espoossa ja Vantaalla. Selkeä hinta.',
  keywords: [
    'Hinauspalvelu Helsinki',
    'Hinauspalvelu Helsinki hinta',
    'Auton hinauspalvelu Helsinki',
    'Halvin hinaus Helsinki',
    'Hinauspalvelu hinta',
  ],
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: service.title,
    description:
      'Hinauspalvelu Helsinki 24/7 — Wrench24. Nopea apu koko pääkaupunkiseudulla.',
    images: [{ url: `${SITE.url}${service.ogImg}` }],
    locale: SITE.locale,
    type: 'website',
    siteName: SITE.name,
  },
  twitter: { card: 'summary_large_image', title: service.title },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  const schema = buildSchema({
    serviceName: service.name,
    serviceSlug: service.slug,
    ogImg: service.ogImg,
    offers: service.offers,
    faqItems: pageData.faqItems ?? [],
    comments: pageData.comments ?? [],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="min-h-screen bg-white" dir="ltr">
        <HeroSection city={SITE.primaryCity} />

        <section className="py-6 sm:py-8 bg-green-200">
          <div className="max-w-7xl mx-auto px-3 sm:px-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-3 sm:mb-4 leading-snug">
              Hinauspalvelu Helsinki — palvelut
            </h2>
            <p className="text-center text-slate-700 mb-6 sm:mb-10 max-w-2xl mx-auto text-sm md:text-base px-1">
              Priorisoidut hakusanat: hinaus, hinta, tiepalvelu, akkuapu ja autonkuljetus Helsingissä
            </p>
            <ServicesGrid city={SITE.primaryCity} />
          </div>
        </section>

        <section className="py-8 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl md:text-3xl font-bold text-center mb-8">
              SEO-palvelusivut
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4">
              {seoPages.map((p) => (
                <Link
                  key={p.slug}
                  href={p.href}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 hover:border-amber-400 hover:shadow-md transition min-h-[44px]"
                >
                  <span className="text-2xl">{p.icon}</span>
                  <h3 className="font-bold text-slate-900 mt-2 text-sm sm:text-base leading-snug">{p.keyword}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-1">Prioriteetti {p.priority} · {p.goal}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-4 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl md:text-3xl font-bold text-center mb-4">
              Palvelualueet — Helsinki
            </h2>
            <p className="text-center text-slate-600 mb-8 text-sm">
              Hinauspalvelu näissä kaupunginosissa
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-8">
              {areaPages.map((area) => (
                <Link
                  key={area.slug}
                  href={areaHref(area.slug)}
                  className="rounded-2xl border border-slate-100 bg-white p-3 sm:p-4 text-center shadow-sm hover:border-amber-400 hover:shadow-md transition min-h-[44px] flex flex-col items-center justify-center"
                >
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm md:text-base leading-snug">{area.name}</h3>
                  <p className="text-[10px] text-slate-500 mt-1">Katso tiedot →</p>
                </Link>
              ))}
            </div>
            <AreasGrid city={SITE.primaryCity} />
          </div>
        </section>

        <ContentIndex />

        <WhyNeedSection
          serviceName="hinauspalvelua"
          cityName={SITE.primaryCity}
        />

        <CommonSituations
          service="hinauspalvelua"
          cityName={SITE.primaryCity}
        />

        <ProcessTimeline
          city={SITE.primaryCity}
          service="Hinauspalvelu"
        />
        <EmergencyChecklist city={SITE.primaryCity} />
        <BeforeAfter city={SITE.primaryCity} />
        <ArrivalTime city={SITE.primaryCity} />
        <ServiceComparison city={SITE.primaryCity} />
        <TrustSection city={SITE.primaryCity} serviceName="Wrench24" />
        <StatisticsSection city={SITE.primaryCity} />
        <RecentJobs city={SITE.primaryCity} />
        <RequestForm
          title="Pyydä hinauspalvelua Helsinki"
          cityName={SITE.primaryCity}
          serviceOptions={service.offers}
        />
        <FaqSection
          cityName={SITE.primaryCity}
          faqItems={pageData.faqItems}
          serviceName="Hinauspalvelu Helsinki"
        />

        <EmergencyCTA
          service="hinauspalvelua"
          city={SITE.primaryCity}
        />
        <Testimonials
          comments={pageData.comments}
          cityName={SITE.primaryCity}
          serviceName="Hinauspalvelu Helsinki"
        />
      </div>
    </>
  );
}
