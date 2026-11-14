// components/FAQ.jsx
export default function FAQ_Schema({ faqs }) {
  const defaultFAQs = [
    {
      question: "هزینه یدک‌کش در مراغه چقدر است؟",
      answer: "هزینه یدک‌کش بستگی به مسافت و نوع خودرو دارد. برای مسیرهای داخل شهر از 200 هزار تومان و برای مسیرهای بین‌شهری از 300 هزار تومان شروع می‌شود. برای دریافت قیمت دقیق با  09381249980 تماس بگیرید."
    },
    {
      question: "امداد خودرو مراغه 24 ساعته است؟",
      answer: "بله، امداد خودرو مراغه به صورت شبانه‌روزی و 24 ساعته در تمام روزهای هفته آماده ارائه خدمات یدک‌کش، خودروبر، مکانیک سیار و باتری‌سازی است."
    },
    {
      question: "چه شهرهایی تحت پوشش هستند؟",
      answer: "امداد خودرو مراغه در شهرهای مراغه، مراغه، بستان‌آباد، تبریز و جاده‌های بین این شهرها خدمات ارائه می‌دهد."
    },
    {
      question: "چقدر طول می‌کشد تا یدک‌کش برسد؟",
      answer: "در شرایط عادی، یدک‌کش ما در کمتر از 20 دقیقه به محل شما می‌رسد. در مناطق دورتر ممکن است تا 30-40 دقیقه زمان ببرد."
    },
    {
      question: "آیا خودروبر لوکس برای خودروهای گران‌قیمت دارید؟",
      answer: "بله، خودروبر لوکس ما با سیستم‌های ایمنی پیشرفته برای حمل خودروهای صفر کیلومتر، لوکس و کلاسیک طراحی شده است."
    },
    {
      question: "مکانیک سیار چه خدماتی ارائه می‌دهد؟",
      answer: "مکانیک سیار ما خدماتی مانند تعویض باتری، رفع مشکلات موتور، تعمیرات اضطراری، پنچرگیری و سایر تعمیرات جزئی را در محل انجام می‌دهد."
    }
  ];

  const questions = faqs || defaultFAQs;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <section className="py-16 bg-white" aria-labelledby="faq-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12">
            سوالات متداول
          </h2>

          <div className="space-y-6" itemScope itemType="https://schema.org/FAQPage">
            {questions.map((faq, index) => (
              <details
                key={index}
                className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors group"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                  <span itemProp="name">{faq.question}</span>
                  <svg 
                    className="w-5 h-5 text-blue-600 transform group-open:rotate-180 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div 
                  className="mt-4 text-gray-700 leading-relaxed"
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <p itemProp="text">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center bg-green-50 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              سوال دیگری دارید؟
            </h3>
            <p className="text-gray-600 mb-6">
              تیم پشتیبانی ما آماده پاسخگویی به سوالات شماست
            </p>
            <a
              href="tel:+989361431410"
              className="inline-flex items-center gap-2 bg-green-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-green-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              تماس با پشتیبانی
            </a>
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
