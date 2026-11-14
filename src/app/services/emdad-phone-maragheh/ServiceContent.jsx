import Link from "next/link";
import Script from "next/script";

const phone = "09381249980";
const phoneFa = "۰۹۳۸۱۲۴۹۹۸۰";

const ServiceContent = () => {
  const faqs = [
    {
      question: "شماره امداد خودرو مراغه چند است؟",
      answer: `شماره مستقیم امداد خودرو مراغه ${phoneFa} است. این خط ۲۴ ساعته برای یدک‌کش، جرثقیل، باتری، پنچرگیری و سوخت‌رسانی پاسخگوست.`,
    },
    {
      question: "آیا شماره امداد خودرو در تعطیلات هم جواب می‌دهد؟",
      answer:
        "بله. همین شماره در جمعه‌ها، تعطیلات رسمی و نیمه‌شب فعال است و نزدیک‌ترین واحد اعزام می‌شود.",
    },
    {
      question: "با تماس چه اطلاعاتی باید بدهم؟",
      answer:
        "موقعیت تقریبی (محله یا کیلومتر جاده)، نوع خودرو، و نوع مشکل (خرابی، پنچری، باتری، سوخت یا نیاز به یدک‌کش).",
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

  return (
    <>
      <Script
        id="emdad-phone-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14" dir="rtl">
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold">
            شماره امداد خودرو مراغه: {phoneFa}
          </h2>
          <p className="mt-4 text-blue-100 leading-8">
            یک شماره برای همه خدمات اضطراری خودرو در مراغه و اطراف — بدون واسطه،
            ۲۴ ساعته.
          </p>
          <a
            href={`tel:${phone}`}
            className="inline-block mt-6 bg-amber-400 text-slate-900 font-black text-xl md:text-2xl px-8 py-4 rounded-2xl"
          >
            تماس: {phoneFa}
          </a>
        </header>

        <section>
          <h2 className="text-2xl font-bold mb-3">این شماره برای چه خدماتی است؟</h2>
          <ul className="space-y-3 text-slate-700">
            <li>
              •{" "}
              <Link href="/services/yedak-kesh-maragheh" className="text-blue-700 underline">
                یدک‌کش و وانت یدک‌کش مراغه
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/jeraghil-maragheh" className="text-blue-700 underline">
                جرثقیل و خودروبر مراغه
              </Link>
            </li>
            <li>• باتری به باتری و پنچرگیری سیار</li>
            <li>• سوخت‌رسانی اضطراری</li>
            <li>
              • مسیرهای{" "}
              <Link href="/services/emdad-khodro-maragheh-bonab" className="text-blue-700 underline">
                بناب
              </Link>
              ،{" "}
              <Link href="/services/maragheh-bostanabad" className="text-blue-700 underline">
                بستان‌آباد
              </Link>{" "}
              و{" "}
              <Link href="/services/maragheh-mianeh" className="text-blue-700 underline">
                میانه
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">چگونه سریع‌تر امداد بگیرید؟</h2>
          <ol className="list-decimal list-inside space-y-3 text-slate-700 pr-2">
            <li>با {phoneFa} تماس بگیرید یا از دکمه تماس بالای صفحه استفاده کنید.</li>
            <li>موقعیت را از روی نقشه یا نام محله/کیلومتر جاده بگویید.</li>
            <li>نوع خدمت را مشخص کنید تا واحد مناسب اعزام شود.</li>
            <li>هزینه تقریبی قبل از حرکت اعلام می‌شود.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">سوالات پرتکرار شماره امداد</h2>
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
