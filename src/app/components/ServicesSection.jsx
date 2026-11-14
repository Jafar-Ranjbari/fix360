 // app/components/ServicesSection.jsx
import { FaTruck, FaPhoneAlt, FaMapMarkerAlt, FaStar, FaShieldAlt, FaClock } from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      icon: <FaTruck className="text-4xl text-red-600" />,
      title: "امداد خودرو مراغه ۲۴ ساعته",
      description:
        "✅ خدمات امداد خودرو مراغه به صورت ۲۴ ساعته و ۷ روز هفته. پاسخگویی سریع در کمتر از ۳۰ دقیقه در تمام مناطق مراغه.",
      keywords: ["امداد خودرو مراغه", "امداد خودرو مراغه 24 ساعت", "شماره امداد خودرو مراغه"],
      features: ["یدک کش فوری", "مکانیک سیار", "باتری به باتری", "پنچرگیری"]
    },
    {
      icon: <FaPhoneAlt className="text-4xl text-blue-600" />,
      title: "شماره امداد خودرو مراغه",
      description:
        "📞 شماره تماس مستقیم امداد خودرو مراغه: 09381249980. مرکز پشتیبانی شبانه‌روزی آماده خدمات‌رسانی در هر ساعت از شبانه‌روز.",
      keywords: ["شماره امداد خودرو مراغه", "امداد خودرو مراغه تماس", "تلفن امداد خودرو مراغه"],
      features: ["پاسخگویی ۱۰ ثانیه‌ای", "مشاوره رایگان", "برآورد هزینه فوری", "رزرو آنلاین"]
    },
    {
      icon: <FaMapMarkerAlt className="text-4xl text-green-600" />,
      title: "خودروبر مراغه - پوشش کامل منطقه",
      description:
        "📍 خدمات خودروبر مراغه در تمام مناطق شهر مراغه، جاده مراغه-مراغه و روستاهای اطراف. حمل ایمن خودرو با کفی و یدک‌کش.",
      keywords: ["خودروبر مراغه", "امداد خودرو مراغه مراغه", "حمل خودرو مراغه"],
      features: ["پوشش ۱۰۰% مراغه", "حمل با کفی ایمن", "تجهیزات مدرن", "رانندگان مجرب"]
    },
    {
      icon: <FaClock className="text-4xl text-purple-600" />,
      title: "خدمات فوری امداد خودرو",
      description:
        "⚡ امداد فوری خودرو در مراغه با کمترین زمان انتظار. میانگین زمان رسیدن: ۲۵ دقیقه در شهر، ۴۰ دقیقه در روستاها.",
      keywords: ["امداد فوری مراغه", "خدمات اضطراری خودرو مراغه", "تعمیر خودرو مراغه"],
      features: ["کمتر از ۳۰ دقیقه", "تعمیر در محل", "ضمانت خدمات", "قیمت منصفانه"]
    },
    {
      icon: <FaShieldAlt className="text-4xl text-orange-600" />,
      title: "امداد خودرو مراغه مراغه",
      description:
        "🛡️ خدمات امداد خودرو در مسیر مراغه به مراغه. پشتیبانی کامل جاده‌ای برای مسافران و رانندگان محلی.",
      keywords: ["امداد خودرو مراغه مراغه", "جاده مراغه مراغه", "امداد جاده‌ای مراغه"],
      features: ["پوشش جاده‌ای", "امداد تصادفات", "سوخت رسانی", "خدمات اضطراری"]
    },
    {
      icon: <FaStar className="text-4xl text-yellow-600" />,
      title: "بهترین امداد خودرو مراغه",
      description:
        "⭐ انتخاب اول مردم مراغه برای خدمات امداد خودرو. رضایت ۹۸% مشتریان، بیش از ۱۰ سال سابقه درخشان در منطقه.",
      keywords: ["بهترین امداد خودرو مراغه", "امداد خودرو معتبر مراغه", "خودروبر مطمئن مراغه"],
      features: ["رضایت ۹۸%", "۱۰+ سال سابقه", "تضمین کیفیت", "پشتیبانی دائمی"]
    }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 md:px-6 text-center">
    
      <div className="max-w-7xl mx-auto">
        {/* هدر با کلمات کلیدی */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
            امداد خودرو مراغه ۲۴ ساعته
          </h1>
          <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
            خدمات تخصصی <strong>امداد خودرو مراغه</strong>، <strong>خودروبر مراغه</strong> و 
            <strong> یدک کش فوری</strong> با پشتیبانی شبانه‌روزی در تمام مناطق مراغه
          </p>
          
          {/* CTA فوری */}
          <div className="mt-8">
            <a
              href="tel: 09381249980"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl shadow-2xl text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all duration-300 animate-pulse"
            >
              <FaPhoneAlt className="ml-3 text-2xl" />
              📞 شماره امداد خودرو مراغه: 09381249980
            </a>
            <p className="text-green-600 font-semibold mt-3 text-lg">
              ⚡ پاسخگویی سریع | خدمات ۲۴ ساعته
            </p>
          </div>
        </div>

        {/* گرید خدمات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col items-center text-center border border-gray-200 hover:border-red-300"
            >
              
              
              {/* عنوان */}
              <h2 className="text-xl font-bold mb-3 text-gray-900 leading-tight">
                {service.title}
              </h2>
              
              {/* توضیحات */}
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              
              {/* کلمات کلیدی */}
              <div className="mb-4">
                <div className="flex flex-wrap justify-center gap-2">
                  {service.keywords.map((keyword, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* ویژگی‌ها */}
              <div className="mt-auto pt-4 border-t border-gray-100 w-full">
                <div className="flex flex-wrap justify-center gap-2">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-gradient-to-r from-red-50 to-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* بخش اطلاعات تکمیلی */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-8 border-2 border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            🎯 چرا امداد خودرو مراغه   
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">۹۸%</div>
              <div className="text-gray-700">رضایت مشتریان</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">۲۵ دقیقه</div>
              <div className="text-gray-700">میانگین زمان رسیدن</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">۱۰+ سال</div>
              <div className="text-gray-700">سابقه درخشان در مراغه</div>
            </div>
          </div>
        </div>

        {/* CTA پایین */}
        <div className="mt-12">
          <p className="text-lg text-gray-700 mb-6">
            برای دریافت خدمات <strong>امداد خودرو مراغه</strong>، <strong>خودروبر مراغه</strong> یا 
            <strong> یدک کش فوری</strong> همین حالا تماس بگیرید:
          </p>
          <a
            href="tel: 09381249980"
            className="inline-flex items-center justify-center px-10 py-4 text-xl font-bold rounded-2xl shadow-2xl text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 transition-all duration-300"
          >
            <FaPhoneAlt className="ml-3 text-2xl" />
            تماس فوری: 09381249980
          </a>
          <p className="text-gray-600 mt-4 text-sm">
            📍 پوشش کامل: مراغه، مراغه، سهند و کلیه روستاهای اطراف
          </p>
        </div>
      </div>
    </section>
  );
}