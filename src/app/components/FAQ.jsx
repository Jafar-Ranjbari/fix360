// components/FAQ.js
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FAQ({ city = "مراغه" }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      id: 1,
      question: `امداد خودرو ${city} چند ساعته کار می‌کند؟`,
      answer: `امداد خودرو ${city} به صورت 24 ساعته و شبانه‌روزی در تمام روزهای هفته، حتی تعطیلات رسمی، آماده خدمت‌رسانی است. در هر ساعت از شبانه‌روز می‌توانید با شماره  09381249980 تماس بگیرید.`,
      keywords: "24 ساعته، شبانه‌روزی، تعطیلات"
    },
    {
      id: 2,
      question: `هزینه یدک‌کش در ${city} چقدر است؟`,
      answer: `هزینه یدک‌کش در ${city} بر اساس تعرفه مصوب اتحادیه و مسافت محاسبه می‌شود. برای دریافت قیمت دقیق یدک‌کش، لطفاً با شماره  09381249980 تماس بگیرید. قیمت‌ها کاملاً شفاف و منصفانه است.`,
      keywords: "قیمت، تعرفه، هزینه یدک‌کش",
      link: "/pricing"
    },
    {
      id: 3,
      question: `چه خدماتی توسط امداد خودرو ${city} ارائه می‌شود؟`,
      answer: `خدمات ما شامل: یدک‌کش و خودروبر (معمولی و لوکس)، مکانیک سیار، باتری‌سازی سیار، پنچرگیری سیار، سوخت‌رسانی، عیب‌یابی خودرو در محل، و خدمات اورژانسی جاده‌ای است.`,
      keywords: "یدک‌کش، خودروبر، مکانیک سیار، باتری‌سازی",
      link: "/services"
    },
    {
      id: 4,
      question: `زمان رسیدن امداد خودرو ${city} به محل چقدر است؟`,
      answer: `در محدوده شهر ${city} معمولاً کمتر از 20 دقیقه و در جاده‌های اطراف (مراغه، بستان‌آباد، تبریز) بسته به مسافت، در سریع‌ترین زمان ممکن به محل شما می‌رسیم. تیم ما همیشه آماده است.`,
      keywords: "سریع، 20 دقیقه، اورژانسی"
    },
    {
      id: 5,
      question: `آیا خدمات امداد خودرو ${city} شامل بیمه می‌شود؟`,
      answer: `بله، تمامی خدمات ما تحت پوشش بیمه مسئولیت حمل و نقل قرار دارد. خودروی شما با کمال احتیاط و ایمنی جابجا می‌شود و در صورت بروز هرگونه خسارت، بیمه پاسخگو است.`,
      keywords: "بیمه، ایمنی، مسئولیت"
    },
    {
      id: 6,
      question: `تفاوت یدک‌کش و خودروبر چیست؟`,
      answer: `یدک‌کش برای خودروهای معمولی و خراب شده مناسب است. خودروبر (لوکس) برای خودروهای گران‌قیمت، صفر کیلومتر، اسپرت و کلاسیک استفاده می‌شود که نیاز به حمل بدون تماس با زمین دارند.`,
      keywords: "یدک‌کش، خودروبر، لوکس"
    },
    {
      id: 7,
      question: `امداد خودرو ${city} در چه مناطقی خدمات ارائه می‌دهد؟`,
      answer: `ما در ${city} و شهرهای اطراف از جمله مراغه، بستان‌آباد، تبریز، مراغه، و جاده‌های بین‌شهری این مناطق خدمات ارائه می‌دهیم. برای مناطق دورتر نیز با هماهنگی قبلی امکان خدمت‌رسانی وجود دارد.`,
      keywords: "پوشش جغرافیایی، مراغه، بستان‌آباد، تبریز"
    },
    {
      id: 8,
      question: `آیا مکانیک سیار می‌تواند مشکل خودرو را در محل برطرف کند؟`,
      answer: `بله، مکانیک سیار ما مجهز به ابزار و تجهیزات تخصصی است و می‌تواند بسیاری از مشکلات رایج مانند باتری، استارت، دینام، سیستم سوخت‌رسانی و... را در محل برطرف کند و نیاز به یدک‌کشی را از بین ببرد.`,
      keywords: "مکانیک سیار، تعمیر در محل، عیب‌یابی"
    },
    {
      id: 9,
      question: `چگونه می‌توانم امداد خودرو ${city} را فراخوانی کنم؟`,
      answer: `کافی است با شماره  09381249980 تماس بگیرید. اپراتور ما موقعیت شما را ثبت کرده و نزدیک‌ترین تیم امداد را به سمت شما اعزام می‌کند. همچنین می‌توانید از طریق واتساپ نیز درخواست دهید.`,
      keywords: "تماس، فراخوانی، شماره تماس"
    },
    {
      id: 10,
      question: `آیا امداد خودرو ${city} برای خودروهای سنگین هم خدمات دارد؟`,
      answer: `بله، ما یدک‌کش و خودروبر مخصوص خودروهای سنگین، کامیون، کامیونت، ون و مینی‌بوس نیز داریم. برای این خدمات لطفاً با شماره  09381249980 تماس بگیرید تا هماهنگی‌های لازم انجام شود.`,
      keywords: "خودروهای سنگین، کامیون، یدک‌کش سنگین"
    }
  ];

  // Schema Markup برای FAQPage
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              سوالات متداول امداد خودرو {city}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              پاسخ سوالات رایج درباره خدمات یدک‌کش، خودروبر، مکانیک سیار و باتری‌سازی در {city}
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <article
                key={item.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-right p-6 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors duration-200"
                  aria-expanded={openIndex === index}
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                      {item.id}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 text-right flex-1">
                      {item.question}
                    </h3>
                  </div>
                  <svg
                    className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-6 pb-6 pr-18">
                    <div className="bg-green-50 rounded-lg p-5 border-r-4 border-blue-500">
                      <p className="text-gray-700 leading-relaxed mb-3">
                        {item.answer}
                      </p>

                      {/* Keywords */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {item.keywords.split('، ').map((keyword, i) => (
                          <span
                            key={i}
                            className="inline-block bg-white text-gray-600 text-xs px-3 py-1 rounded-full border border-gray-200"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>

                      {/* Internal Link */}
                      {item.link && (
                        <Link
                          href={item.link}
                          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200"
                        >
                          <span>اطلاعات بیشتر</span>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        
        </div>
      </section>

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
