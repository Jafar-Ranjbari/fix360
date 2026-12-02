import React from "react";
import Link from "next/link";
import { SITE } from "../lib/site";

export default function FaqSection({
  faqItems = [],
  cityName = SITE.primaryCity,
  serviceName = "Wrench24",
  siteName = SITE.name,
}) {
  const formatText = (text = "") =>
    text
      .replace(/\[cityName\]/g, cityName)
      .replace(/\[serviceName\]/g, serviceName);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: formatText(faq.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: formatText(faq.answer),
      },
    })),
  };

  return (
    <>
      <section
        className="py-10 md:py-16 bg-gradient-to-b from-gray-50 to-white max-w-7xl mx-auto px-4"
        aria-labelledby="faq-heading"
        dir="ltr"
      >
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8 md:mb-12">
            <h2
              id="faq-heading"
              className="text-xl md:text-3xl font-extrabold text-gray-900 mb-3"
            >
              Usein kysytyt kysymykset — {serviceName} {cityName}
            </h2>

            <p className="text-sm md:text-base text-gray-600 max-w-3xl mx-auto">
              Vastauksia yleisimpiin kysymyksiin {serviceName}-palvelusta {cityName}ssa | {siteName}
            </p>
          </header>

          <div className="space-y-3 md:space-y-4">
            {faqItems.map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
              >
                <summary className="flex items-center justify-between gap-3 p-4 md:p-6 cursor-pointer list-none">
                  <div className="flex items-center md:items-start gap-3 flex-1">
                    <span className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-[11px] md:text-sm shadow-sm">
                      {index + 1}
                    </span>
                    <h3 className="text-[14px] md:text-base font-bold text-gray-800 leading-snug md:leading-relaxed mt-0.5">
                      {formatText(item.question)}
                    </h3>
                  </div>

                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-transform duration-300 group-open:rotate-180 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>

                <div className="px-4 md:px-6 pb-5">
                  <div className="bg-red-50/50 rounded-lg p-3.5 md:p-5 border-l-2 md:border-l-4 border-red-500">
                    <p className="text-gray-700 leading-relaxed mb-3 text-[13px] md:text-sm">
                      {formatText(item.answer)}
                    </p>

                    {item.keywords && (
                      <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3">
                        {item.keywords.split(", ").map((k, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-white border border-gray-200 px-2.5 py-0.5 rounded-full text-gray-500"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.link && (
                      <Link
                        href={item.link}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold text-[12px] md:text-sm"
                      >
                        Lue lisää
                      </Link>
                    )}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
