import Link from "next/link";
import Script from "next/script";

const ServiceContent = () => {
  // -------- اطلاعات تماس و هدر --------
  const phone = "۰۹۳۸۱۲۴۹۹۸۰";
  const phoneDisplay = "09381249980";
  const altPhone = "09381249980";
  const address = "آذربایجان شرقی، مراغه";
  const email = "info@emdadkhodromaragheh.ir";

  // -------- جاده‌های اصلی برای پوشش یدک‌کش --------
  const roads = [
    "جاده مراغه - بناب",
    "جاده مراغه - عجب‌شیر",
    "جاده مراغه - هشترود",
    "جاده مراغه - میاندوآب",
    "جاده مراغه - ملکان",
    "جاده مراغه - آذرشهر",
    "آزادراه تبریز - مراغه",
    "کمربندی مراغه",
    "جاده مراغه - سارچم",
    "جاده مراغه - چاراویماق",
  ];

  // -------- اسکیما برای سازمان --------
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: "یدک‌کش و امداد خودرو مراغه",
    description:
      "ارائه خدمات یدک‌کش، خودروبر، جرثقیل و امداد خودرو در مراغه و جاده‌های اطراف با اعزام فوری کمتر از ۳۰ دقیقه",
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "مراغه",
      addressRegion: "آذربایجان شرقی",
      addressCountry: "IR",
    },
    openingHours: "Mo-Su 00:00-23:59",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <article className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        {/* ============================================================ */}
        {/* H1: تیتر اصلی صفحه */}
        {/* ============================================================ */}
        <header className="bg-gradient-to-l from-blue-700 to-blue-600 text-white rounded-3xl p-6 md:p-10">
          <h2 className="text-2xl md:text-4xl font-extrabold">
            امداد خودرو مراغه ۲۴ ساعته با اعزام فوری کمتر از ۳۰ دقیقه |{" "}
            {altPhone}
          </h2>

          <p className="mt-4 text-blue-100 leading-8 text-base md:text-lg">
            اگر خودروی شما در مراغه یا جاده‌های اطراف (بناب، عجب‌شیر، هشترود،
            میاندوآب، ملکان و آذرشهر) دچار مشکل شده است، تیم یدک‌کش و امداد خودرو
            ما با ناوگان کامل شامل یدک‌کش سبک، سنگین، خودروبر و جرثقیل، در کمتر
            از ۳۰ دقیقه به محل شما اعزام می‌شود. شماره تماس مستقیم: {phoneDisplay}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="bg-white/20 px-4 py-2 rounded-full">۲۴ ساعته</span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              اعزام کمتر از ۳۰ دقیقه
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              پوشش جاده‌های مراغه و بناب
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full">
              شماره: {phoneDisplay}
            </span>
          </div>
        </header>

        {/* ============================================================ */}
        {/* H2: اهمیت امداد خودرو مراغه */}
        {/* ============================================================ */}
        <section>
          <h2 className="text-2xl font-bold mb-4">اهمیت امداد خودرو مراغه</h2>

          {/* H3: نقش امداد خودرو در کاهش استرس رانندگان */}
          <h3 className="text-xl font-bold mt-6 mb-3">
            نقش امداد خودرو در کاهش استرس رانندگان
          </h3>
          <p className="text-slate-700 leading-8">
            توقف ناگهانی خودرو در جاده، به ویژه در مسیرهای پرتردد مانند آزادراه
            تبریز-مراغه یا جاده مراغه-بناب، یکی از استرس‌زاترین تجربه‌ها برای
            هر راننده‌ای است. نگرانی از ایمنی سرنشینان، ترس از جریمه یا تصادف
            ثانویه و همچنین دغدغه هزینه‌های سنگین یدک‌کش، همگی عواملی هستند که
            می‌توانند لحظات سختی را ایجاد کنند. در چنین شرایطی، وجود یک تیم
            امداد خودرو حرفه‌ای و شبانه‌روزی در مراغه، مانند یک نفس‌گیر عمل
            می‌کند. ما با اعزام سریع و تجهیزات کامل، نه تنها خودروی شما را به
            محل امن منتقل می‌کنیم، بلکه با پشتیبانی آرام‌بخش و مشاوره تلفنی،
            استرس شما را به حداقل می‌رسانیم. رانندگانی که تجربه استفاده از
            خدمات یدک‌کش مراغه را داشته‌اند، اذعان دارند که حضور به‌موقع تیم
            امداد، ترس و نگرانی آنها را به طرز چشمگیری کاهش داده است.
          </p>

          {/* H3: نمونه‌ای از تجربه واقعی رانندگان در جاده‌های مراغه */}
          <h3 className="text-xl font-bold mt-6 mb-3">
            نمونه‌ای از تجربه واقعی رانندگان در جاده‌های مراغه
          </h3>
          <p className="text-slate-700 leading-8">
            یکی از رانندگان که در مسیر جاده مراغه-عجب‌شیر با خرابی ناگهانی
            موتور مواجه شده بود، تعریف می‌کند: «نیمه‌شب بود و هوا بسیار سرد.
            ماشینم یک‌باره خاموش شد و هیچ راهی برای روشن کردن آن نبود. با شماره
            امداد خودرو مراغه تماس گرفتم و اپراتور با آرامش کامل راهنماییم کرد.
            کمتر از ۲۵ دقیقه بعد، یدک‌کش به محل رسید و ماشین را با دقت کامل سوار
            کرد. راننده یدک‌کش نه تنها حرفه‌ای بود، بلکه با اخلاق خوبش، اضطراب
            من را از بین برد. این تجربه نشان داد که داشتن یک خدمات یدک‌کش معتبر
            در مراغه، چقدر می‌تواند حیاتی باشد.» ما همواره تلاش می‌کنیم تا با
            ارائه خدمات سریع، ایمن و با قیمت شفاف، چنین تجربه مثبتی را برای همه
            رانندگان در مراغه و جاده‌های اطراف رقم بزنیم.
          </p>
        </section>

        {/* ============================================================ */}
        {/* H2: جدول تعرفه خدمات امداد خودرو در مراغه ۱۴۰۵ */}
        {/* ============================================================ */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            جدول تعرفه خدمات امداد خودرو در مراغه ۱۴۰۵
          </h2>

          <p className="text-slate-700 leading-8 mb-4">
            کلیه تعرفه‌های یدک‌کش، خودروبر و جرثقیل در مراغه بر اساس مسافت، نوع
            خودرو و شرایط جاده محاسبه می‌شود. جدول زیر تعرفه‌های مصوب و شفاف
            مجموعه ما را نشان می‌دهد. لطفاً توجه داشته باشید که قیمت‌ها ممکن است
            بنا به نرخ‌های روز و شرایط خاص تغییر کنند، بنابراین برای استعلام دقیق،
            حتماً با شماره {phoneDisplay} تماس بگیرید.
          </p>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر تا ۵۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر تا ۵۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۱,۲۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۱,۵۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۲,۰۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۵۰ تا ۱۰۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۵۰ تا ۱۰۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۲,۱۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۲,۶۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۳,۲۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۱۰۰ تا ۱۵۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۱۰۰ تا ۱۵۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۳,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۳,۷۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۴,۵۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۱۵۰ تا ۲۰۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۱۵۰ تا ۲۰۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۴,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۴,۹۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۶,۰۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۲۰۰ تا ۳۰۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۲۰۰ تا ۳۰۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۶,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۷,۵۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۹,۰۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۳۰۰ به بالا */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            تعرفه حمل با نیسان یدک‌کش و چرخگیر برون‌شهر از ۳۰۰ کیلومتر به بالا:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۸,۵۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۱۰,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۱۲,۰۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: یدک‌کش و چرخگیر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            یدک‌کش و چرخگیر (خدمات ویژه)
          </h3>
          <p className="text-slate-700 leading-8 mb-4">
            خدمات یدک‌کش و چرخگیر ما برای خودروهای سنگین، کامیون‌ها، اتوبوس‌ها و
            خودروهای امدادی طراحی شده است. این خدمات با استفاده از جرثقیل‌های
            توانمند و چرخگیرهای مخصوص انجام می‌شود که قادر به حمل خودروهای با
            وزن بالا در جاده‌های کوهستانی و برفی هستند. تعرفه این خدمات بر اساس
            وزن خودرو، مسافت و شرایط جاده محاسبه می‌شود. برای دریافت قیمت دقیق
            و هماهنگی، با شماره {phoneDisplay} تماس بگیرید.
          </p>

          {/* H3: کامیونت خودرو سوار برون‌شهر از ۱۰ تا ۱۰۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            کامیونت خودرو سوار برون‌شهر از ۱۰ تا ۱۰۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۲,۵۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۳,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۳,۸۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: کامیونت خودرو سوار برون‌شهر بیشتر از ۱۰۰ کیلومتر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            کامیونت خودرو سوار برون‌شهر بیشتر از ۱۰۰ کیلومتر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۳,۵۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۴,۲۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۵,۰۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: کامیونت خودرو سوار درون‌شهر */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            کامیونت خودرو سوار درون‌شهر:
          </h3>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="min-w-full text-sm text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 border">نوع خودرو</th>
                  <th className="px-4 py-2 border">تعرفه (تومان)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 border">سواری سبک</td>
                  <td className="px-4 py-2 border">۱,۰۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">وانت و نیسان</td>
                  <td className="px-4 py-2 border">۱,۳۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border">خودروهای لوکس و خارجی</td>
                  <td className="px-4 py-2 border">۱,۸۰۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* H3: سواری و موتور سیکلت */}
          <h3 className="text-xl font-bold mt-6 mb-2">
            سواری و موتور سیکلت (خدمات ویژه)
          </h3>
          <p className="text-slate-700 leading-8 mb-4">
            برای خودروهای سواری و موتورسیکلت‌ها، تعرفه‌های ویژه و مقرون‌به‌صرفه‌ای
            در نظر گرفته شده است. حمل موتورسیکلت با یدک‌کش مخصوص و خودروهای سواری
            با کفی‌های استاندارد انجام می‌شود. در صورت نیاز به انتقال خودروی
            سواری یا موتورسیکلت در مراغه و حومه، با شماره {phoneDisplay} تماس
            بگیرید تا تعرفه دقیق را دریافت کنید.
          </p>
        </section>

        {/* ============================================================ */}
        {/* H2: انواع خودرو قابل یدک‌کش + وانت یدک‌کش */}
        {/* ============================================================ */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            انواع خودرو قابل یدک‌کش در مراغه
          </h2>
          <p className="text-slate-700 leading-8 mb-4">
            ناوگان یدک کش مراغه برای طیف گسترده‌ای از خودروها آماده است. قبل از
            اعزام، نوع خودرو و وضعیت چرخ‌ها را اعلام کنید تا واحد مناسب (چرخ‌گیر،
            کفی یا وانت یدک‌کش) انتخاب شود.
          </p>
          <ul className="space-y-3 text-slate-700 list-disc list-inside pr-4">
            <li>
              <strong>سواری داخلی:</strong> پراید، تیبا، ساینا، پژو ۲۰۶/۴۰۵،
              سمند، دنا، رانا، ال۹۰
            </li>
            <li>
              <strong>سواری خارجی و کراس‌اوور سبک:</strong> با کفی یا خودروبر برای
              جلوگیری از آسیب زیر خودرو
            </li>
            <li>
              <strong>وانت و نیسان:</strong> آریسان، نیسان وانت، پیکاپ سبک — معمولاً
              با وانت یدک‌کش یا چرخ‌گیر
            </li>
            <li>
              <strong>خودروهای تصادفی:</strong> با تسمه و قفل ایمن؛ در صورت نیاز
              جرثقیل
            </li>
          </ul>

          <h3 className="text-xl font-bold mt-8 mb-3">
            وانت یدک کش مراغه — سرویس پرتقاضا
          </h3>
          <p className="text-slate-700 leading-8 mb-4">
            جستجوی «وانت یدک کش» نشان می‌دهد رانندگان برای حمل سریع و
            مقرون‌به‌صرفه به این ناوگان نیاز دارند. وانت یدک‌کش ما برای انتقال
            سواری سبک و وانت در داخل شهر مراغه و مسیرهای کوتاه بین‌شهری (مثل
            بناب و عجب‌شیر) اعزام می‌شود؛ زمان رسیدن معمولاً زیر ۳۰ دقیقه و
            هزینه شفاف قبل از حرکت اعلام می‌گردد. اگر خودروی لوکس یا کاملاً
            آسیب‌دیده دارید، خودروبر کفی پیشنهاد می‌کنیم.
          </p>
          <ul className="space-y-2 text-slate-700">
            <li>• مناسب خرابی موتور، اتمام سوخت و انتقال به تعمیرگاه</li>
            <li>• پوشش مناطق شهری، شهرک صنعتی و کمربندی مراغه</li>
            <li>• هماهنگی همزمان با مکانیک سیار در صورت امکان تعمیر در محل</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">
            مناطق تحت پوشش و زمان اعزام یدک‌کش
          </h2>
          <p className="text-slate-700 leading-8 mb-4">
            داخل شهر مراغه معمولاً ۱۵ تا ۳۰ دقیقه؛ جاده‌های بناب و عجب‌شیر
            کمی بیشتر. برای مسیرهای دورتر مثل میانه یا بستان‌آباد، زمان و هزینه
            جداگانه اعلام می‌شود.
          </p>
          <ul className="space-y-2 text-slate-700">
            {roads.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </section>

        {/* ============================================================ */}
        {/* H2: خدمات امداد خودرو مراغه */}
        {/* ============================================================ */}
        <section>
          <h2 className="text-2xl font-bold mb-4">خدمات امداد خودرو مراغه</h2>

          <p className="text-slate-700 leading-8 mb-4">
            مجموعه ما فراتر از یدک‌کش، طیف گسترده‌ای از خدمات امداد خودرو را در
            مراغه و شهرهای اطراف ارائه می‌دهد. تمامی خدمات با بالاترین کیفیت،
            تجهیزات مدرن و رعایت کامل ایمنی انجام می‌شود. خدمات ما شامل موارد
            زیر است:
          </p>

          <ul className="space-y-3 text-slate-700 list-disc list-inside pr-4">
            <li>
              <strong>یدک‌کش مراغه:</strong> حمل خودروهای خراب، تصادفی و بدون
              سوخت با یدک‌کش‌های سبک و سنگین.
            </li>
            <li>
              <strong>خودروبر مراغه:</strong> حمل خودروهای لوکس، صفر کیلومتر و
              اسپرت با کفی‌های مخصوص بدون تماس با زمین.
            </li>
            <li>
              <strong>جرثقیل مراغه:</strong> جابجایی خودروهای سنگین، کامیون‌ها و
              اتوبوس‌ها با جرثقیل‌های توانمند.
            </li>
            <li>
              <strong>مکانیک سیار مراغه:</strong> تعمیر خودرو در محل (موتور،
              برق، دینام، استارت و ...).
            </li>
            <li>
              <strong>باتری به باتری مراغه:</strong> تعویض باتری و امداد باتری
              در هر نقطه از شهر و جاده.
            </li>
            <li>
              <strong>پنچرگیری سیار مراغه:</strong> تعمیر و تعویض لاستیک پنچر
              در محل.
            </li>
            <li>
              <strong>سوخت‌رسانی سیار:</strong> تأمین سوخت (بنزین و گازوئیل) برای
              خودروهای بدون سوخت در جاده.
            </li>
            <li>
              <strong>امداد خودرو سایپا و ایران خودرو:</strong> خدمات تخصصی برای
              برندهای سایپا، ایران خودرو و سایر خودروهای داخلی و خارجی.
            </li>
          </ul>

          <p className="text-slate-700 leading-8 mt-4">
            تمامی این خدمات با شماره {phoneDisplay} قابل درخواست هستند و در
            کمترین زمان ممکن (کمتر از ۳۰ دقیقه در مراغه و حومه) به محل اعزام
            می‌شوند. ما در تمام روزهای هفته و تعطیلات رسمی، ۲۴ ساعته در خدمت
            شما هستیم.
          </p>
        </section>

        {/* ============================================================ */}
        {/* H2: جهت درخواست خدمات امداد خودرو مراغه، یدک‌کش، حمل خودرو، خودروبر با شماره تماس بگیرید */}
        {/* ============================================================ */}
        <section className="bg-blue-50 rounded-3xl p-6 md:p-10 border border-blue-100">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">
            جهت درخواست خدمات امداد خودرو مراغه، یدک‌کش مراغه، حمل خودرو مراغه،
            خودروبر مراغه با شماره تماس‌های امداد خودرو امداد مراغه تماس حاصل فرمایید:
          </h2>

          <div className="text-center">
            <p className="text-xl font-bold text-blue-700">
              شماره تماس مستقیم: {phoneDisplay}
            </p>
            <p className="text-lg text-slate-700 mt-2">
              شماره پشتیبانی دوم: {altPhone}
            </p>
            <p className="text-slate-600 mt-2">
              آدرس: {address} | ایمیل: {email}
            </p>
            <p className="text-slate-600 mt-1 text-sm">
              خدمات ۲۴ ساعته، شبانه‌روزی، حتی در تعطیلات رسمی
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* H2: شماره تماس‌های امداد خودرو مراغه */}
        {/* ============================================================ */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            شماره تماس‌های امداد خودرو مراغه
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border rounded-2xl p-5 bg-white shadow-sm">
              <p className="font-bold">شماره اصلی:</p>
              <p className="text-xl text-blue-700">{phoneDisplay}</p>
            </div>
            <div className="border rounded-2xl p-5 bg-white shadow-sm">
              <p className="font-bold">شماره پشتیبانی:</p>
              <p className="text-xl text-blue-700">{altPhone}</p>
            </div>
            <div className="border rounded-2xl p-5 bg-white shadow-sm">
              <p className="font-bold">آدرس:</p>
              <p className="text-slate-700">{address}</p>
            </div>
            <div className="border rounded-2xl p-5 bg-white shadow-sm">
              <p className="font-bold">ایمیل:</p>
              <p className="text-slate-700">{email}</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">صفحات مرتبط امداد خودرو مراغه</h2>
          <ul className="space-y-2 text-blue-700">
            <li>
              •{" "}
              <Link href="/services/jeraghil-maragheh" className="underline">
                جرثقیل مراغه
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/emdad-khodro-maragheh-bonab" className="underline">
                امداد خودرو بناب
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/maragheh-bostanabad" className="underline">
                امداد خودرو بستان‌آباد
              </Link>
            </li>
            <li>
              •{" "}
              <Link href="/services/maragheh-mianeh" className="underline">
                امداد خودرو میانه
              </Link>
            </li>
          </ul>
        </section>

    
      </article>
    </>
  );
};

export default ServiceContent;