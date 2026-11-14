 import React from "react";
import Image from "next/image";
import { Phone, Clock, Zap, Shield } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Clock, label: "پاسخگویی سریع" },
  { icon: Zap,   label: "اعزام فوری"     },
  { icon: Shield, label: "ضمانت خدمات"  },
];

const ServiceHero = ({
  h1Title,
  serviceName = "امداد خودرو",
  cityName = "مراغه",
  description,
  imageSrc,
  imageAlt,
  phoneNumber = "09381249980",
  badgeText = "خدمات ۲۴ ساعته",
  patternSrc,
  trustItems = TRUST_ITEMS,
  priority = true,
}) => {
  const finalDescription =
    description ||
    `نیاز به ${serviceName} دارید؟ تیم امداد خودرو مراغه در کمترین زمان در ${cityName} به محل شما می‌رسد. خدمات سریع، مطمئن و شبانه‌روزی.`;

  const finalImageAlt = imageAlt || `${serviceName} در ${cityName}`;

  return (
    <header className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 overflow-hidden">

      {/* پترن پس‌زمینه — فقط اگر patternSrc پاس داده شده باشد */}
      {patternSrc && (
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          aria-hidden="true"
          style={{ backgroundImage: `url(${patternSrc})` }}
        />
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Content */}
          <div>
            <span className="inline-block bg-green-500/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {badgeText}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {h1Title}
            </h1>

            <p className="text-lg md:text-xl mb-8 text-blue-50 leading-relaxed text-justify">
              {finalDescription}
            </p>

            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center gap-3 bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 mb-8"
              aria-label={`تماس با ${serviceName} در ${cityName}: ${phoneNumber}`}
            >
              <Phone className="w-6 h-6" aria-hidden="true" />
              تماس فوری: {phoneNumber}
            </a>

            {/* Trust Indicators */}
            <ul className="flex flex-wrap gap-6 text-sm font-medium" aria-label="ویژگی‌های خدمات">
              {trustItems.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-blue-300" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="relative h-[350px] sm:h-[400px] md:h-[500px] w-full">
            <Image
              src={imageSrc}
              alt={finalImageAlt}
              fill
              priority={priority}
              quality={85}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-2xl shadow-2xl"
            />
          </div>

        </div>
      </div>
    </header>
  );
};

export default ServiceHero;
