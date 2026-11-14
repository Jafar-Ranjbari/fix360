import Link from "next/link";
import Script from "next/script";

const phone = "09381249980";

const ServiceContent = () => {
  const faqs = [
    {
      question: "فاصله مراغه تا بستان‌آباد چقدر است و امداد چقدر طول می‌کشد؟",
      answer:
        "فاصله تقریبی محور مراغه تا بستان‌آباد حدود ۵۵ کیلومتر است. تیم امداد خودرو مراغه معمولاً بین ۳۰ تا ۴۵ دقیقه به محل می‌رسد؛ در ترافیک یا برف ممکن است کمی بیشتر شود.",
    },
    {
      question: "هزینه امداد خودرو مراغه به بستان‌آباد از چقدر شروع می‌شود؟",
      answer:
        "برای خدمات پایه درون‌مسیری (سوخت‌رسانی یا امداد سبک) هزینه از حدود ۳۰۰ هزار تومان شروع می‌شود. هزینه یدک‌کش و خودروبر بر اساس نوع خودرو و کیلومتر اعلام می‌شود.",
    },
    {
      question: "آیا در خود شهر بستان‌آباد هم امداد دارید؟",
      answer:
        "بله. علاوه بر جاده اصلی، داخل شهر بستان‌آباد، کمربندی و روستاهای نزدیک محور تحت پوشش هستند. شماره تماس ۲۴ ساعته ۰۹۳۸۱۲۴۹۹۸۰ است.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "امداد خودرو مراغه به بستان‌آباد",
    serviceType: "امداد جاده‌ای و یدک‌کش",
    provider: {
      "@type": "LocalBusiness",
      name: "امداد خودرو مراغه",
      telephone: phone,
    },
    areaServed: [
      { "@type": "City", name: "مراغه" },
      { "@type": "City", name: "بستان‌آباد" },
    ],
    description:
      "اعزام امداد خودرو در مسیر مراغه–بستان‌آباد با زمان رسیدن حدود ۳۰ تا ۴۵ دقیقه و هزینه شفاف از ۳۰۰ هزار تومان.",
  };

  return (
    <>
      <Script
        id="bostanabad-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="bostanabad-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10">
          <h2 className="text-2xl md:text-4xl font-extrabold">
            امداد خودرو بستان‌آباد از مراغه — ۳۰ دقیقه تا محل شما
          </h2>
          <p className="mt-4 text-blue-100 leading-8">
            اگر در مسیر مراغه به بستان‌آباد یا داخل بستان‌آباد گیر کرده‌اید، تیم
            ما با یدک‌کش، سوخت‌رسانی و باتری به باتری اعزام می‌شود. فاصله حدود
            ۵۵ کیلومتر است و میانگین رسیدن ۳۰ تا ۴۵ دقیقه. هزینه پایه از ۳۰۰
            هزار تومان — قبل از اعزام اعلام می‌شود.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">۵۵ کیلومتر مسیر</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۳۰–۴۵ دقیقه اعزام</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">از ۳۰۰ هزار تومان</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۲۴ ساعته</span>
          </div>
        </header>

        <section>
          <h2 className="text-2xl font-bold mb-3">
            چرا امداد مسیر بستان‌آباد با امداد خودرو مراغه؟
          </h2>
          <p className="text-slate-700 leading-8">
            محور مراغه–بستان‌آباد بخشی از مسیر دسترسی به تبریز و آزادراه است؛
            توقف در این جاده به‌خصوص شب‌ها و زمستان خطرناک است. ما ناوگان
            مستقر در مراغه را طوری توزیع می‌کنیم که درخواست‌های بستان‌آباد
            اولویت بگیرند. خدمات شامل سوخت اضطراری، تعویض لاستیک، شارژ باتری،
            مکانیک سیار سبک و{" "}
            <Link href="/services/yedak-kesh-maragheh" className="text-blue-700 underline">
              یدک‌کش مراغه
            </Link>{" "}
            تا تعمیرگاه مورد نظر شماست.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">
            زمان رسیدن و هزینه در مسیر بستان‌آباد
          </h2>
          <ul className="space-y-3 text-slate-700">
            <li>• فاصله تقریبی مراغه تا بستان‌آباد: حدود ۵۵ کیلومتر</li>
            <li>• زمان اعزام معمول: ۳۰ تا ۴۵ دقیقه (بسته به نقطه دقیق)</li>
            <li>• شروع تعرفه خدمات پایه: از ۳۰۰٬۰۰۰ تومان</li>
            <li>• یدک‌کش سواری سبک در این مسیر: طبق مسافت و نوع خودرو اعلام می‌شود</li>
            <li>• پوشش: جاده اصلی، کمربندی بستان‌آباد، روستاهای بین راه</li>
          </ul>
          <p className="text-slate-700 leading-8 mt-4">
            برای استعلام لحظه‌ای با {phone} تماس بگیرید و موقعیت را بفرستید تا
            هزینه و زمان دقیق اعلام شود.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">مناطق تحت پوشش این صفحه</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• خروجی مراغه به سمت بستان‌آباد / تبریز</li>
            <li>• نقاط بین راهی و روستاهای کنار محور</li>
            <li>• کمربندی و ورودی‌های شهر بستان‌آباد</li>
            <li>• اتصال به آزادراه و مسیرهای فرعی نزدیک بستان‌آباد</li>
          </ul>
          <p className="text-slate-600 text-sm mt-3">
            برای مسیرهای دیگر مثل{" "}
            <Link href="/services/maragheh-mianeh" className="text-blue-700 underline">
              امداد مراغه به میانه
            </Link>{" "}
            یا{" "}
            <Link href="/services/emdad-khodro-maragheh-bonab" className="text-blue-700 underline">
              امداد خودرو بناب
            </Link>{" "}
            صفحات جداگانه داریم تا محتوا تکراری نباشد.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">سوالات پرتکرار مسیر بستان‌آباد</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="border rounded-2xl p-5">
                <h3 className="font-bold mb-2">{f.question}</h3>
                <p className="text-slate-700 leading-8">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </>
  );
};

export default ServiceContent;
