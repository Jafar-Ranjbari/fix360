import Link from "next/link";
import Script from "next/script";

const phone = "09381249980";

const ServiceContent = () => {
  const faqs = [
    {
      question: "فاصله واقعی مراغه تا میانه چقدر است؟",
      answer:
        "مسیر رایج از مراغه به میانه از سمت هشترود حدود ۱۱۰ کیلومتر است و بسته به ترافیک و شرایط جاده معمولاً بین ۱٫۵ تا ۲ ساعت رانندگی طول می‌کشد. تیم امداد از مراغه اعزام می‌شود و زمان رسیدن تقریبی ۴۵ تا ۷۰ دقیقه است.",
    },
    {
      question: "کدام مسیر برای اعزام امداد به میانه استفاده می‌شود؟",
      answer:
        "معمولاً محور مراغه–هشترود–میانه پوشش داده می‌شود. نقاط بین راهی مثل اطراف هشترود، پیچ‌های کوهستانی و ورودی شرقی میانه هم در محدوده خدمت هستند.",
    },
    {
      question: "آیا یدک‌کش برای مسیر طولانی میانه دارید؟",
      answer:
        "بله. برای سواری و وانت از یدک‌کش و خودروبر مناسب استفاده می‌کنیم. هزینه بر اساس کیلومتر و نوع خودرو قبل از حرکت اعلام می‌شود.",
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
        id="mianeh-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10">
          <h2 className="text-2xl md:text-4xl font-extrabold">
            امداد خودرو اختصاصی محور مراغه–میانه
          </h2>
          <p className="mt-4 text-blue-100 leading-8">
            این صفحه فقط برای مسیر میانه نوشته شده است — نه کپی از صفحات
            بستان‌آباد یا بناب. فاصله تقریبی ۱۱۰ کیلومتر از مسیر هشترود، اعزام
            تیم از مراغه حدود ۴۵ تا ۷۰ دقیقه، و پوشش نقاط کوهستانی و ورودی
            میانه. تماس فوری: {phone}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">≈۱۱۰ کیلومتر</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">مسیر هشترود</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۴۵–۷۰ دقیقه اعزام</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">۲۴ ساعته</span>
          </div>
        </header>

        <section>
          <h2 className="text-2xl font-bold mb-3">
            ویژگی‌های مسیر مراغه به میانه برای امداد جاده‌ای
          </h2>
          <p className="text-slate-700 leading-8">
            برخلاف مسیر کوتاه‌تر بناب یا محور بستان‌آباد، جاده میانه طولانی‌تر
            و در بخش‌هایی کوهستانی‌تر است. توقف ناگهانی در پیچ‌ها یا شانه باریک
            خطر تصادف ثانویه دارد؛ به همین دلیل اولویت ما ایمنی محل، نصب مثلث
            خطر و سپس اعزام نزدیک‌ترین واحد یدک‌کش یا مکانیک سیار است. اگر فقط
            سوخت یا باتری نیاز دارید، ممکن است بدون یدک‌کش کامل مشکل حل شود.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">زمان اعزام تقریبی بر اساس نقطه</h2>
          <ul className="space-y-3 text-slate-700">
            <li>• خروجی شرقی مراغه به سمت هشترود: حدود ۳۰–۴۰ دقیقه</li>
            <li>• اطراف هشترود و نقاط میانی مسیر: حدود ۴۵–۶۰ دقیقه</li>
            <li>• نزدیکی ورودی میانه و داخل شهر میانه: حدود ۶۰–۷۰ دقیقه</li>
            <li>• شرایط برفی یا مه: زمان با هماهنگی اپراتور اعلام می‌شود</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">خدمات قابل درخواست در مسیر میانه</h2>
          <ul className="space-y-3 text-slate-700">
            <li>• یدک‌کش سواری و وانت تا تعمیرگاه در میانه یا بازگشت به مراغه</li>
            <li>• خودروبر برای خودروهای لوکس و آسیب‌دیده</li>
            <li>• سوخت‌رسانی اضطراری در نقاط دور از جایگاه</li>
            <li>• باتری به باتری و تعویض لاستیک در محل امن</li>
            <li>
              • در صورت نیاز سنگین، هماهنگی با{" "}
              <Link href="/services/jeraghil-maragheh" className="text-blue-700 underline">
                جرثقیل مراغه
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">پوشش جغرافیایی این صفحه</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• جاده مراغه–هشترود–میانه</li>
            <li>• نقاط بین راهی و روستاهای کنار محور</li>
            <li>• ورودی‌های شهر میانه و مسیرهای فرعی نزدیک</li>
            <li>• انتقال بین تعمیرگاه‌های میانه و مراغه</li>
          </ul>
          <p className="text-slate-600 text-sm mt-3">
            برای مسیرهای کوتاه‌تر ببینید:{" "}
            <Link href="/services/maragheh-bostanabad" className="text-blue-700 underline">
              امداد بستان‌آباد
            </Link>
            {" · "}
            <Link href="/services/emdad-khodro-maragheh-bonab" className="text-blue-700 underline">
              امداد بناب
            </Link>
            {" · "}
            <Link href="/services/yedak-kesh-maragheh" className="text-blue-700 underline">
              یدک‌کش مراغه
            </Link>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">سوالات پرتکرار مسیر میانه</h2>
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
