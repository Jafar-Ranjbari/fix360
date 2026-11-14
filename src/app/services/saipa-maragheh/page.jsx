
import { buildSchema } from '../../lib/schema';
import { city } from '../../lib/cities';
import pageData from './data.json';

import ServiceHero from '../../components/ServiceHero';
import ServiceContent from './ServiceContent';
import ServiceFeatures from '../../components/ServiceFeatures';
import ServiceStats from '../../components/ServiceStats';
import HowItWorks from '../../components/HowItWorks';
import EmergencyCTA from '../../components/EmergencyCTA';
import FaqSection from '../../components/FaqSection';
import Testimonials from '../../components/Testimonials';
import RequestForm from '../../components/RequestForm';
import CoverageAreas from '../../components/CoverageAreas';
import ServicesGrid from '../../components/ServicesGrid';

const service = {
  name: 'امداد خودرو سایپا مراغه',
  slug: 'saipa-maragheh',
  title: 'امداد خودرو سایپا مراغه | پراید تیبا ساینا | ۰۹۳۸۱۲۴۹۹۸۰',
  heroImg: '/images/emdad-khodro-maragheh.webp',
  ogImg: '/images/emdad-khodro-maragheh.webp',
  offers: ['امداد سایپا اضطراری', 'امداد سایپا شبانه روزی', 'تعمیر سایپا در محل'],
};

export const metadata = {
  title: service.title,
  description: `امداد تخصصی سایپا در مراغه — پراید، تیبا، ساینا و کوییک. تعمیر در محل، باتری و یدک‌کش ۲۴ ساعته. تماس: ${city.phone}`,
  alternates: {
    canonical: `https://www.emdadkhodromaragheh.ir/services/${service.slug}`,
  },
  openGraph: {
    title: service.title,
    description: `امداد خودرو سایپا مراغه با شماره ${city.phone}`,
    images: [{ url: `https://www.emdadkhodromaragheh.ir${service.ogImg}` }],
    locale: 'fa_IR',
    type: 'website',
    siteName: 'امداد خودرو مراغه',
  },
  twitter: { card: 'summary_large_image', title: service.title },
  robots: { index: true, follow: true },
};

export default function Page() {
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
      <ServiceHero imageSrc={service.heroImg} priority  serviceName={service.name} cityName={city.name} h1Title={"امداد خودرو سایپا مراغه  مراغه"}/>
      <ServiceContent />
      <ServiceFeatures siteName="" cityName={city.name}  serviceName={service.name} />
      <ServiceStats cityName={city.name} serviceName={service.name} />
      <HowItWorks phone={city.phone} city={city.name} serviceName={service.name} />
      <EmergencyCTA phone={city.phone}   city={city.name} brandName={service.name} />
      <FaqSection  cityName={city.name}  faqItems={pageData.faqItems} serviceName={service.name}  />
      <Testimonials comments={pageData.comments} cityName={city.name} phoneNumber={city.phone} serviceName={service.name}  />
      <CoverageAreas areas={city.coverageAreas} />
      {/* خدمات */}
            <section className="py-4 bg-green-200">
              <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-xl md:text-3xl font-bold text-center mb-12">
                  خدمات امداد خودرو مراغه
                </h2>
                <ServicesGrid city="مراغه" />
              </div>
            </section>
      <RequestForm title="درخواست  امداد خودرو سایپا مراغه  " phone={city.phone}  cityName={city.name} serviceOptions={service.offers} />
    </>
  );
}
