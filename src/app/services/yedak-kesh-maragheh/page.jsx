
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
  name: 'یدک کش مراغه',
  slug: 'yedak-kesh-maragheh',
  title: 'یدک کش مراغه | شماره یدک کش خودرو ۰۹۳۸۱۲۴۹۹۸۰ | وانت یدک‌کش',
  heroImg: '/images/emdad-khodro-maragheh.webp',
  ogImg: '/images/emdad-khodro-maragheh.webp',
  offers: ['یدک کش اضطراری', 'وانت یدک‌کش', 'یدک کش شبانه روزی', 'یدک کش سیار', 'شماره یدک کش خودرو'],
};

export const metadata = {
  title: service.title,
  description: `شماره یدک کش خودرو در ${city.name}: ${city.phone} — یدک‌کش و وانت یدک‌کش ۲۴ ساعته، اعزام زیر ۳۰ دقیقه در شهر و جاده. هزینه شفاف قبل از اعزام.`,
  alternates: {
    canonical: `https://www.emdadkhodromaragheh.ir/services/${service.slug}`,
  },
  openGraph: {
    title: service.title,
    description: `یدک کش سیار مراغه و وانت یدک‌کش — تماس فوری ${city.phone}`,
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

      <ServiceHero imageSrc={service.heroImg} priority  serviceName={service.name} cityName={city.name} h1Title={"یدک کش مراغه | وانت یدک‌کش ۲۴ ساعته"}/>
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
      <RequestForm title="درخواست  یدک کش " phone={city.phone}  cityName={city.name} serviceOptions={service.offers} />
    </>
  );
}
