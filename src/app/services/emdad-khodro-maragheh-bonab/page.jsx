
import { buildSchema } from '../../lib/schema';
import { city } from '../../lib/cities';
import pageData from './data.json';

import ServiceHero from '../../components/ServiceHero';
import ServiceContent from './ServiceContent';
import ServiceFeatures from '../../components/ServiceFeatures';
import ServiceStats from '../../components/ServiceStats';
import HowItWorks from '../../components/HowItWorks';
import EmergencyCTA from '../../components/EmergencyCTA';
import ServicesGrid from '../../components/ServicesGrid';
import FaqSection from '../../components/FaqSection';
import Testimonials from '../../components/Testimonials';
import RequestForm from '../../components/RequestForm';
import CoverageAreas from '../../components/CoverageAreas';

const service = {
  name: 'امداد خودرو بناب',
  slug: 'emdad-khodro-maragheh-bonab',
  title: 'امداد خودرو بناب | شماره ۰۹۳۸۱۲۴۹۹۸۰ | اعزام ۱۵–۲۵ دقیقه',
  heroImg: '/images/emdad-khodro-maragheh.webp',
  ogImg: '/images/emdad-khodro-maragheh.webp',
  offers: [
    'امداد خودرو بناب اضطراری',
    'یدک‌کش مراغه به بناب',
    'امداد خودرو بناب شبانه روزی',
  ],
};

export const metadata = {
  title: service.title,
  description: `امداد خودرو بناب ۲۴ ساعته — یدک‌کش، باتری و سوخت در شهر بناب و جاده مراغه. اعزام ۱۵ تا ۲۵ دقیقه. تماس فوری: ${city.phone}`,
  alternates: {
    canonical: `https://www.emdadkhodromaragheh.ir/services/${service.slug}`,
  },
  openGraph: {
    title: service.title,
    description: `امداد خودرو بناب با شماره ${city.phone} — پوشش کامل شهر و جاده مراغه–بناب`,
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

      <ServiceHero
        imageSrc={service.heroImg}
        priority
        serviceName={service.name}
        cityName="بناب"
        h1Title="امداد خودرو بناب | اعزام سریع از مراغه"
      />
      <ServiceContent />
      <ServiceFeatures siteName="" cityName="بناب" serviceName={service.name} />
      <ServiceStats cityName="بناب" serviceName={service.name} />
      <HowItWorks phone={city.phone} city="بناب" serviceName={service.name} />
      <EmergencyCTA phone={city.phone} city="بناب" brandName={service.name} />
      <FaqSection cityName="بناب" faqItems={pageData.faqItems} serviceName={service.name} />
      <Testimonials
        comments={pageData.comments}
        cityName="بناب"
        phoneNumber={city.phone}
        serviceName={service.name}
      />
      <CoverageAreas areas={city.coverageAreas} />

      <section className="py-4 bg-green-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl md:text-3xl font-bold text-center mb-12">
            خدمات امداد خودرو مراغه
          </h2>
          <ServicesGrid city="مراغه" />
        </div>
      </section>
      <RequestForm
        title="درخواست امداد خودرو بناب"
        phone={city.phone}
        cityName="بناب"
        serviceOptions={service.offers}
      />
    </>
  );
}
