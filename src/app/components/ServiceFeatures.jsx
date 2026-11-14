import React from "react";
import { Zap, Clock, Shield } from "lucide-react";

// مپ کردن رنگ‌ها برای جلوگیری از مشکل شناسایی نشدن کلاس‌های داینامیک در تیلوایند
const colorMap = {
  blue: {
    bg: "bg-gradient-to-br from-blue-50 to-blue-100",
    iconBg: "bg-green-600",
  },
  green: {
    bg: "bg-gradient-to-br from-green-50 to-green-100",
    iconBg: "bg-green-600",
  },
  purple: {
    bg: "bg-gradient-to-br from-purple-50 to-purple-100",
    iconBg: "bg-purple-600",
  },
  red: {
    bg: "bg-gradient-to-br from-red-50 to-red-100",
    iconBg: "bg-red-600",
  }
};

// نگاشت آیکون‌ها
const iconMap = {
  zap: Zap,
  clock: Clock,
  shield: Shield,
};

const ServiceFeatures = ({
  cityName = "مراغه",
  serviceName = "بنزین رسانی سیار",
  siteName = "امدادچی",
  features = []
}) => {
  // تابع کمکی برای جایگزینی کلمات کلیدی در متن‌ها
  const formatText = (text) => {
    return text
      ?.replace(/\[cityName\]/g, cityName)
      ?.replace(/\[serviceName\]/g, serviceName)
      ?.replace(/\[siteName\]/g, siteName);
  };

  // داده‌های پیش‌فرض در صورت ارسال نشدن prop (کاملاً داینامیک)
  const defaultFeatures = [
    {
      id: 1,
      title: "سرویس فوری",
      description: `در کمتر از ۳۰ دقیقه به محل شما در [cityName] می‌رسیم و خدمات [serviceName] را ارائه می‌دهیم.`,
      iconName: "zap",
      color: "blue",
    },
    {
      id: 2,
      title: "۲۴ ساعته و ۷ روز هفته",
      description: `هر زمان که نیاز داشتید، حتی نیمه شب یا تعطیلات، تیم [siteName] در [cityName] آماده خدمت‌رسانی است.`,
      iconName: "clock",
      color: "green",
    },
    {
      id: 3,
      title: "تضمین کیفیت خدمات",
      description: `تمامی مراحل [serviceName] با بالاترین استانداردهای ایمنی و توسط تکنسین‌های مجرب انجام می‌شود.`,
      iconName: "shield",
      color: "purple",
    },
  ];

  const displayFeatures = features.length > 0 ? features : defaultFeatures;

  return (
    <section className="py-16 bg-white" aria-labelledby="features-heading">
      <div className="container mx-auto px-4">
        
        {/* هدر بخش - سئو شده */}
        <header className="text-center mb-12">
          <h2 id="features-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            چرا {serviceName} {siteName} در {cityName}؟
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ما با تجربه چندین ساله، بهترین خدمات {serviceName} را در {cityName} به صورت تضمینی ارائه می‌دهیم.
          </p>
        </header>

        {/* گرید ویژگی‌ها */}
        <div className="grid md:grid-cols-3 gap-8">
          {displayFeatures.map((feature) => {
            const IconComponent = iconMap[feature.iconName] || Zap;
            const theme = colorMap[feature.color] || colorMap.blue;

            return (
              <article 
                key={feature.id} 
                className={`${theme.bg} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className={`${theme.iconBg} w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md`}>
                  <IconComponent className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {formatText(feature.title)}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {formatText(feature.description)}
                </p>
              </article>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default ServiceFeatures;
