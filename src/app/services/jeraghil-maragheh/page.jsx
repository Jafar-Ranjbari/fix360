
import { buildSchema } from '../../lib/schema';
import { city } from '../../lib/cities';
import pageData from './data.json';

import ServiceHero from '../../components/ServiceHero';
import ServiceContent from './ServiceContent';
import ServiceFeatures from '../../components/ServiceFeatures';
import EmergencyCTA from '../../components/EmergencyCTA';
import ServicesGrid from '../../components/ServicesGrid';
import FaqSection from '../../components/FaqSection';
import Testimonials from '../../components/Testimonials';
import RequestForm from '../../components/RequestForm';

import WhyNeedSection from "../../components/WhyNeedSection";
import CommonSituations from "../../components/CommonSituations";
import ProcessTimeline from "../../components/ProcessTimeline";
import EmergencyChecklist from "../../components/EmergencyChecklist";
import BeforeAfter from "../../components/BeforeAfter";
import ArrivalTime from "../../components/ArrivalTime";
import ServiceComparison from "../../components/ServiceComparison";
import TrustSection from "../../components/TrustSection";
import StatisticsSection from "../../components/StatisticsSection";
import NearbyCities from "../../components/NearbyCities";
import RecentJobs from "../../components/RecentJobs";



const service = {
  name: 'جرثقیل مراغه',
  slug: 'jeraghil-maragheh',
  title: 'جرثقیل مراغه | شماره جرثقیل ۲۴ ساعته | اعزام زیر ۳۰ دقیقه',
  heroImg: '/images/emdad-khodro-maragheh.webp',
  ogImg: '/images/emdad-khodro-maragheh.webp',
  offers: ['جرثقیل اضطراری', 'جرثقیل شبانه روزی', 'جرثقیل سیار', 'شماره جرثقیل'],
};

export const metadata = {
  title: service.title,
  description: `جرثقیل و خودروبر سیار در ${city.name} — حمل خودروهای سنگین و تصادفی، اعزام زیر ۳۰ دقیقه، شبانه‌روزی. شماره جرثقیل: ${city.phone}`,
  alternates: {
    canonical: `https://www.emdadkhodromaragheh.ir/services/${service.slug}`,
  },
  openGraph: {
    title: service.title,
    description: `شماره جرثقیل مراغه ${city.phone} — اعزام فوری جرثقیل سبک و سنگین ۲۴ ساعته`,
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

      <ServiceHero imageSrc={service.heroImg} priority serviceName={service.name} cityName={city.name} h1Title={"جرثقیل مراغه"} />
      <ServiceContent />
      <ServiceFeatures siteName="" cityName={city.name} serviceName={service.name} />
    
      {/* startt..............*/}
      <WhyNeedSection
        serviceName={pageData.serviceName}
        cityName="مراغه"
      />

      <CommonSituations cityName="مراغه" />

      <ProcessTimeline city="مراغه" service= "شماره  جرثقیل "/>
      <EmergencyChecklist city="مراغه" />
      <BeforeAfter city="مراغه" />
      <ArrivalTime city="مراغه" />
      <ServiceComparison city="مراغه" />
      <TrustSection city="مراغه"  service= "شماره  جرثقیل "/>
      <StatisticsSection city="مراغه" />
      <NearbyCities />
      <RecentJobs city="مراغه" />



      {/* end  ..............*/}

      {/* خدمات */}
      <section className="py-4 bg-green-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl md:text-3xl font-bold text-center mb-12">
            خدمات امداد خودرو مراغه
          </h2>
          <ServicesGrid city="مراغه" />
        </div>
      </section>
      <RequestForm title="درخواست  جرثقیل " phone={city.phone} cityName={city.name} serviceOptions={service.offers} />


      <FaqSection cityName="مراغه" faqItems={pageData.faqItems} serviceName= "شماره جرثقیل " />

      <EmergencyCTA
        service= "شماره جرثقیل "
        city="مراغه"
        phone="09381249980"
      />
      <Testimonials
        comments={pageData.comments}
        cityName="مراغه"
        phoneNumber="09381249980"
        service="شماره جرثقیل "
      />
    </>
  );
}
