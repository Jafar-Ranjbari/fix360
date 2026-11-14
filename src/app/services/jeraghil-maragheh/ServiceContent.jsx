import Link from "next/link";
import Script from "next/script";

const ServiceContent = ({
  cityName = "مراغه",
  serviceName = "شماره جرثقیل ",
}) => {
  // -------- Default Data Generator (مهم‌ترین بخش برای SEO مقیاس‌پذیر) --------

  const roads = [
    `جاده ${cityName} - تبریز`,
    `جاده ${cityName} - مراغه`,
    "آزادراه پیامبر اعظم",
    `بلوارهای اصلی ${cityName}`,
    "مناطق صنعتی و حومه شهر",
    "جاده‌های روستایی اطراف",
  ];

  const faqs = [
    {
      question: `هزینه ${serviceName} در ${cityName} چقدر است؟`,
      answer:
        "هزینه شماره جرثقیل مراغه بر اساس فاصله، نوع خودرو (سواری، سنگین، موتورسیکلت) و شرایط جاده تعیین می‌شود. برای اطلاع دقیق با امداد تماس بگیرید.",
    },
    {
      question: `آیا ${serviceName} در جاده‌های ${cityName} شبانه‌روزی ارائه می‌شود؟`,
      answer:
        "بله، خدمات شماره جرثقیل مراغه در مراغه و تمام جاده‌های ارتباطی آن به صورت ۲۴ ساعته و حتی در تعطیلات رسمی فعال است.",
    },
    {
      question: `مدت زمان اعزام ${serviceName} در ${cityName} چقدر است؟`,
      answer:
        "به طور متوسط بین ۱۵ تا ۳۰ دقیقه بسته به موقعیت مکانی و ترافیک مسیر.",
    },
  ];

  // -------- FAQ Schema --------
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      {/* SEO SCHEMA */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* MAIN */}
      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        {/* HERO */}
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10">
             <h2 className="text-3xl md:text-5xl font-extrabold">
            {serviceName}      |        {serviceName}  
          </h2>

          <p className="mt-4 text-blue-100 leading-8">
            خدمات {serviceName}  و جاده‌های اطراف به صورت شبانه‌روزی
            آماده انتقال خودروهای خراب، تصادفی یا بدون سوخت است. با تجهیزات مدرن
            و رانندگان مجرب، خیالتان از بابت حمل ایمن خودرو راحت باشد.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">
              ۲۴ ساعته
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              اعزام فوری
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              پوشش شهری و جاده‌ای
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              بیمه بار
            </span>
          </div>
        </header>

        {/* INTRO */}
        <section>
          <h2 className="text-2xl font-bold mb-3">
            خدمات {serviceName} در {cityName} چیست؟
          </h2>

          <p className="text-slate-700 leading-8">
            {serviceName} یکی از ضروری‌ترین خدمات امداد خودرو است که در مواقع
            خرابی موتور، تصادف، اتمام سوخت یا هر مشکل دیگری که خودرو قادر به حرکت نباشد،
            خودروی شما را به مقصد (تعمیرگاه، منزل یا هر جای دیگر) منتقل می‌کند.
            در {cityName} ما با ناوگان متنوع یدک‌کش (سبک، نیمه‌سنگین و سنگین) پاسخگوی
            رانندگان محترم هستیم.
          </p>
        </section>

        {/* BENEFITS */}
        <section>
          <h2 className="text-2xl font-bold mb-5">
            مزایای استفاده از {serviceName} در {cityName}
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="border rounded-2xl p-5">
              <h3 className="font-bold mb-2">اعزام سریع</h3>
              <p className="text-sm text-slate-600">
                کمترین زمان انتظار با استفاده از GPS و توزیع هوشمند ناوگان
              </p>
            </div>

            <div className="border rounded-2xl p-5">
              <h3 className="font-bold mb-2">پوشش کامل شهری و برون‌شهری</h3>
              <p className="text-sm text-slate-600">
                از خیابان‌های مرکز مراغه تا آزادراه پیامبر اعظم و جاده‌های روستایی
              </p>
            </div>

            <div className="border rounded-2xl p-5">
              <h3 className="font-bold mb-2">نرخ‌های شفاف و رقابتی</h3>
              <p className="text-sm text-slate-600">
                هزینه بر اساس مسافت و نوع خودرو، بدون هزینه پنهان
              </p>
            </div>
          </div>
        </section>

        {/* NEED SERVICE */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            چه زمانی به {serviceName} در {cityName} نیاز پیدا می‌کنید؟
          </h2>

          <ul className="space-y-3 text-slate-700">
            <li>• خرابی موتور یا سیستم انتقال قدرت در مسیر</li>
            <li>• تصادف و عدم امکان حرکت خودرو</li>
            <li>• اتمام سوخت در جاده یا نقاط دور از جایگاه</li>
            <li>• پنچری یا خرابی لاستیک بدون ابزار تعویض</li>
            <li>• داغ کردن موتور یا خرابی رادیاتور</li>
            <li>• انتقال خودرو از یک تعمیرگاه به تعمیرگاه دیگر</li>
          </ul>
        </section>

        {/* ROADS */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            پوشش جاده‌ای و مناطق تحت پوشش {serviceName} در {cityName}
          </h2>

          <ul className="space-y-2 text-slate-700">
            {roads.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
          <p className="text-slate-600 text-sm mt-3">
            * در صورت نیاز به یدک‌کش در جاده‌های فرعی یا روستاهای اطراف مراغه،
            لطفاً هنگام تماس موقعیت دقیق را اعلام کنید.
          </p>
        </section>

        {/* COST */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            هزینه {serviceName} در {cityName} چگونه محاسبه می‌شود؟
          </h2>

          <p className="text-slate-700 leading-8">
            تعرفه شماره جرثقیل مراغه در مراغه بر اساس فاصله (کیلومتر طی شده)، نوع خودرو
            (سواری، وانت، مینی‌بوس، کامیون) و شرایط جاده (عادی، برفی، کوهستانی)
            تعیین می‌شود. مسافت زیر ۱۰ کیلومتر درون شهری نرخ مصوب دارد و مازاد
            بر آن به ازای هر کیلومتر محاسبه می‌گردد. برای دریافت قیمت دقیق و لحظه‌ای
            می‌توانید با شماره امداد تماس بگیرید.
          </p>
        </section>

        {/* TIPS */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            نکات مهم برای کاهش نیاز به {serviceName}
          </h2>

          <ul className="space-y-3 text-slate-700">
            <li>• به صورت دوره ای وضعیت موتور، روغن و خنک‌کننده را بررسی کنید</li>
            <li>• قبل از سفرهای طولانی سلامت لاستیک‌ها و باتری را چک کنید</li>
            <li>• همیشه مثلث خطر و جعبه کمک‌های اولیه همراه داشته باشید</li>
            <li>• در صورت شنیدن صدای غیرعادی، در اولین جایگاه امن توقف کرده و با امداد تماس بگیرید</li>
            <li>• شماره‌های امداد خودرو را در تلفن همراه ذخیره کنید</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">خدمات مرتبط امداد خودرو مراغه</h2>
          <p className="text-slate-700 leading-8 mb-3">
            اگر به جای جرثقیل به یدک‌کش سبک یا امداد مسیرهای بین‌شهری نیاز دارید،
            این صفحات را ببینید:
          </p>
          <ul className="space-y-2 text-slate-700">
            <li>
              •{" "}
              <Link href="/services/yedak-kesh-maragheh" className="text-blue-700 underline">
                یدک‌کش و وانت یدک‌کش مراغه
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/maragheh-bostanabad" className="text-blue-700 underline">
                امداد خودرو مراغه به بستان‌آباد
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/maragheh-mianeh" className="text-blue-700 underline">
                امداد خودرو مراغه به میانه
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/emdad-khodro-maragheh-bonab" className="text-blue-700 underline">
                امداد خودرو بناب
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
};

export default ServiceContent;