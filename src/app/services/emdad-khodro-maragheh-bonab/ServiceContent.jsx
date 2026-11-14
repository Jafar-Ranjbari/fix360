import Link from "next/link";
import Script from "next/script";

const phone = "09381249980";

const ServiceContent = () => {
  const faqs = [
    {
      question: "فاصله مراغه تا بناب برای امداد خودرو چقدر است؟",
      answer:
        "فاصله تقریبی حدود ۲۵ کیلومتر است. تیم امداد از مراغه معمولاً بین ۱۵ تا ۲۵ دقیقه به بناب یا جاده بین دو شهر می‌رسد.",
    },
    {
      question: "شماره امداد خودرو بناب چند است؟",
      answer: `همان خط امداد خودرو مراغه پاسخگوی بناب است: ${phone}. درخواست یدک‌کش، سوخت، باتری و مکانیک سیار از همین شماره ثبت می‌شود.`,
    },
    {
      question: "آیا داخل شهر بناب هم پوشش دارید؟",
      answer:
        "بله. میدان ولیعصر، خیابان طالقانی، شهرک دانشگاه، کوی بهار و مسیر جاده تبریز نزدیک بناب تحت پوشش هستند.",
    },
    {
      question: "هزینه امداد در بناب چگونه حساب می‌شود؟",
      answer:
        "بر اساس نوع خدمت (سوخت، باتری، یدک‌کش) و کیلومتر اعلام می‌شود. چون مسیر کوتاه است، هزینه معمولاً کمتر از مسیرهای طولانی مثل میانه است.",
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
        id="bonab-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10">
          <h2 className="text-2xl md:text-4xl font-extrabold">
            امداد خودرو بناب — نزدیک‌ترین پوشش از پایگاه مراغه
          </h2>
          <p className="mt-4 text-blue-100 leading-8">
            بناب حدود ۲۵ کیلومتر با مراغه فاصله دارد؛ به همین دلیل زمان اعزام
            کوتاه‌تر از مسیرهایی مثل میانه یا بستان‌آباد است. یدک‌کش، سوخت‌رسانی،
            باتری به باتری و مکانیک سیار ۲۴ ساعته با شماره {phone}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">≈۲۵ کیلومتر</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۱۵–۲۵ دقیقه</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">جاده مراغه–بناب</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۲۴ ساعته</span>
          </div>
        </header>

        <section>
          <h2 className="text-2xl font-bold mb-3">معرفی سرویس امداد خودرو بناب</h2>
          <p className="text-slate-700 leading-8">
            این صفحه مخصوص رانندگان بناب و مسافران محور مراغه–بناب است. محتوای
            آن با صفحات بستان‌آباد و میانه متفاوت است چون فاصله، ترافیک و نقاط
            پرتکرار خرابی فرق دارد. رایج‌ترین درخواست‌ها در بناب: اتمام سوخت در
            جاده، پنچری نزدیک میدان‌ها، و نیاز به{" "}
            <Link href="/services/yedak-kesh-maragheh" className="text-blue-700 underline">
              یدک‌کش مراغه
            </Link>{" "}
            برای انتقال به تعمیرگاه.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">زمان اعزام و مسیر</h2>
          <ul className="space-y-3 text-slate-700">
            <li>• فاصله تقریبی مراغه–بناب: ۲۵ کیلومتر</li>
            <li>• زمان اعزام معمول داخل بناب و جاده بین دو شهر: ۱۵ تا ۲۵ دقیقه</li>
            <li>• پوشش جاده تبریز نزدیک بناب و ورودی‌های شهر</li>
            <li>• امکان هماهنگی همزمان با جرثقیل در صورت خودرو سنگین</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">مناطق پرتکرار درخواست در بناب</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• میدان ولیعصر و میدان انقلاب بناب</li>
            <li>• خیابان طالقانی و کوی بهار</li>
            <li>• شهرک دانشگاه بناب</li>
            <li>• جاده مراغه–بناب و نقاط بین راهی</li>
            <li>• مسیرهای فرعی اطراف بناب به سمت عجب‌شیر و ملکان</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">سوالات پرتکرار امداد خودرو بناب</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="border rounded-2xl p-5">
                <h3 className="font-bold mb-2">{f.question}</h3>
                <p className="text-slate-700 leading-8">{f.answer}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-600 text-sm mt-4">
            مسیرهای مرتبط:{" "}
            <Link href="/services/jeraghil-maragheh" className="text-blue-700 underline">
              جرثقیل مراغه
            </Link>
            {" · "}
            <Link href="/services/maragheh-bostanabad" className="text-blue-700 underline">
              امداد بستان‌آباد
            </Link>
            {" · "}
            <Link href="/services/maragheh-mianeh" className="text-blue-700 underline">
              امداد میانه
            </Link>
          </p>
        </section>
      </article>
    </>
  );
};

export default ServiceContent;
