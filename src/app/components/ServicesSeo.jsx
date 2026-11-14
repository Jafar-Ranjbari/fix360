//ServicesSeo.jsx component
import React, { memo } from "react";
import Link from "next/link";
import {
  FaRegClock,
  FaTruck,
  FaCarSide,
  FaTools,
  FaWrench,
  FaRegStar,
  FaCarCrash,
  FaRoad,
  FaDollarSign,
  FaBatteryThreeQuarters,
  FaGasPump,
  FaHammer,
  FaKey,
  FaClipboardList,
} from "react-icons/fa";

const services = [
  {
    title: "امداد خودرو مراغه ۲۴ ساعته",
    desc: "ارائه خدمات امداد خودرو در تمام ساعات شبانه‌روز در سطح شهر و جاده‌های مراغه.",
    icon: <FaRegClock />,
    link: "/services/emdad-hashtrood-24h",
  },
  {
    title: "امداد خودرو بستان‌آباد",
    desc: "پوشش کامل امداد خودرو و یدک‌کشی در بستان‌آباد و اطراف.",
    icon: <FaTruck />,
    link: "/services/emdad-bostan",
  },
  {
    title: "امداد خودرو مراغه",
    desc: "امداد خودرو مراغه :☎️  09381249980 تعمیر در محل مکانیکی ",
    icon: <FaCarSide />,
    link: "/services/kafi-hashtrood",
  },
  {
    title: "امداد خودرو مراغه مراغه",
    desc: "حمل ایمن انواع خودرو با خودروبر کفی مخصوص در محدوده  مراغه مراغه .",
    icon: <FaCarSide />,
    link: "/services/emdad-miyaneh",
  },

    {
    title: " شماره امداد خودرو مراغه",
    desc: "بکسل ایمن و استاندارد خودروهای سبک و سنگین در مراغه.",
    icon: <FaRoad />,
    link: "/services/number-emdad-hashtrood",
  },

   {
    title: "امداد خودرو کفی مراغه",
    desc: "حمل ایمن انواع خودرو با خودروبر کفی مخصوص در محدوده  مراغه مراغه .",
    icon: <FaCarSide />,
    link: "/services/kafi-hashtrood",
  },

  {
    title: "یدک کش فوری در مراغه",
    desc: "اعزام یدک کش سریع و مطمئن در کوتاه‌ترین زمان ممکن در مراغه.",
    icon: <FaTruck />,
    link: "/services/yadak-hashtrood",
  },

  {
    title: "بهترین امداد خودرو مراغه",
    desc: "خدمات حرفه‌ای و سریع امداد خودرو مراغه، معتبرترین امداد خودرو مراغه.",
    icon: <FaRegStar />,
    link: "/services/best-emdad-hashtrood",
  },
  {
    title: "مکانیک سیار شبانه روزی مراغه",
    desc: "خدمات مکانیکی سیار در هر ساعت از شبانه‌روز در جاده‌ها و شهر مراغه.",
    icon: <FaTools />,
    link: "/services/makanik-siar-hashtrood",
  },
  {
    title: "امداد خودرو مراغه",
    desc: "تعمیرات تخصصی جلوبندی و تعلیق در محل توسط مکانیک‌های مجرب.",
    icon: <FaWrench />,
    link: "/services/jelobandi-hashtrood",
  },

  {
    title: "جرثقیل حمل خودرو در مراغه",
    desc: "ارائه جرثقیل برای حمل خودروهای تصادفی و از کار افتاده در مراغه.",
    icon: <FaCarCrash />,
    link: "/services/jerasghil-hashtrood",
  },

  {
    title: "خودروبر ارزان در مراغه",
    desc: "ارائه خدمات خودروبر با قیمت منالهفسب و پشتیبانی کامل در مراغه.",
    icon: <FaDollarSign />,
    link: "/services/khodrobar-arzan-hashtrood",
  },
  {
    title: "امداد باتری در مراغه",
    desc: "تعمیر و تعویض باتری در محل با تجهیزات کامل در سراسر مراغه.",
    icon: <FaBatteryThreeQuarters />,
    link: "/services/battery-hashtrood",
  },
  {
    title: "سوخت رسانی سیار مراغه",
    desc: "ارسال سوخت بنزین و گازوئیل در محل برای خودروهای مانده در راه.",
    icon: <FaGasPump />,
    link: "/services/fuel-hashtrood",
  },
  {
    title: "پنچرگیری سیار مراغه",
    desc: "تعمیر پنچری خودرو در محل بدون نیاز به مراجعه به تعمیرگاه.",
    icon: <FaHammer />,
    link: "/services/panchar-hashtrood",
  },
  {
    title: "باز کردن قفل خودرو مراغه",
    desc: "باز کردن درب خودروهای قفل شده بدون آسیب به قفل یا شیشه.",
    icon: <FaKey />,
    link: "/services/ghofl-hashtrood",
  },
  {
    title: "دیاگ و عیب یابی سیار مراغه",
    desc: "بررسی خطاهای خودرو با دستگاه دیاگ پیشرفته در محل.",
    icon: <FaClipboardList />,
    link: "/services/diag-hashtrood",
  },
  {
    title: "امداد خودرو مراغه",
    desc: "تأمین و ارسال قطعات یدکی در محل برای انواع خودروها.",
    icon: <FaKey />,
    link: "/services/yadaki-hashtrood",
  },
  {
    title: "یدک کش نیسان چرخگیر مراغه",
    desc: "حمل خودرو با نیسان چرخگیر برای مسیرهای صعب‌العبور مراغه.",
    icon: <FaKey />,
    link: "/services/nisan-hashtrood",
  },
  {
    title: "امداد خودرو برای تصادف در مراغه",
    desc: "امداد فوری برای خودروهای تصادفی با خودروبرهای مخصوص.",
    icon: <FaCarCrash />,
    link: "/services/tasadof-hashtrood",
  },
  {
    title: "امداد خودرو مراغه",
    desc: "خدمات ویژه برای خودروهای سمند، دنا و محصولات ایران‌خودرو.",
    icon: <FaKey />,
    link: "/services/samand-hashtrood",
  },
  {
    title: "امداد خودرو مراغه",
    desc: "خدمات تخصصی امداد خودرو و یدک‌کشی برای پژو ۲۰۶ و ۲۰۷.",
    icon: <FaCarSide />,
    link: "/services/peugeot-hashtrood",
  },
];
// کارت سرویس - memoized
const ServiceCard = memo(({ service }) => (
  <Link
    href={service.link}
    className="border rounded-xl p-4 hover:bg-yellow-100 transition-all duration-300 flex flex-col items-center text-center"
  >
 
    <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
    <p className="text-gray-600 text-sm mt-1">{service.desc}</p>
    <span className="text-xs text-red-600 mt-2 font-medium hover:underline">
      ادامه مطلب
    </span>
  </Link>
));

const ServiceSeo = () => {
  return (
    <section className="px-4 py-10 bg-white">
      <h2 className="text-2xl font-bold text-center mb-6 text-red-600">
        امداد خودرو مراغه
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </section>
  );
};

export default ServiceSeo;
