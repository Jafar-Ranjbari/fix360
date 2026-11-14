  'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

// ایمپورت استایل‌های Swiper
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';

export default function WhyUs({
  nameSite = "امداد خودرو",
  city = "مراغه",
  phoneNumber = " 09381249980",
  customReasons = null
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const defaultReasons = [
    {
      id: 1,
      title: "پوشش سراسری ۲۴ ساعته",
      description: `${nameSite} در ${city} به صورت شبانه‌روزی و در تمام ایام هفته، حتی تعطیلات رسمی، آماده خدمت‌رسانی است. شما در هر ساعت از شبانه‌روز می‌توانید روی ما حساب کنید.`,
      icon: "⏰",
      color: "blue",
      stats: "24/7"
    },
    {
      id: 2,
      title: "تیم متخصص و مجرب",
      description: `تیم ${nameSite} متشکل از رانندگان حرفه‌ای و مکانیک‌های باتجربه است که با استفاده از دانش روز و تجهیزات مدرن، بهترین خدمات را در ${city} ارائه می‌دهند.`,
      icon: "🔧",
      color: "green",
      stats: "+10 سال"
    },
    {
      id: 3,
      title: "سرعت در رسیدن به محل",
      description: `ما می‌دانیم که وقت شما ارزشمند است. به همین دلیل، ${nameSite} در ${city} تلاش می‌کند تا در کمتر از ۲۰ دقیقه به محل شما برسد.`,
      icon: "⚡",
      color: "yellow",
      stats: "<20 دقیقه"
    },
    {
      id: 4,
      title: "قیمت‌گذاری شفاف و منصفانه",
      description: `بدون هیچ هزینه پنهان! تعرفه‌های ${nameSite} بر اساس نرخ مصوب اتحادیه است و قبل از شروع کار به شما اطلاع داده می‌شود. اطمینان از ${nameSite} در ${city} را تجربه کنید.`,
      icon: "💰",
      color: "purple",
      stats: "100% شفاف"
    },
    {
      id: 5,
      title: "تجهیزات مدرن و کامل",
      description: `از یدک‌کش کفی و چرخ‌گیر تا ابزارهای تخصصی عیب‌یابی، ${nameSite} مجهزترین ناوگان امدادی را در ${city} فراهم کرده است.`,
      icon: "🚛",
      color: "red",
      stats: "10+ خودرو"
    },
    {
      id: 6,
      title: "بیمه کامل خدمات",
      description: `تمامی خدمات ${nameSite} تحت پوشش کامل بیمه مسئولیت حمل و نقل است تا بالاترین سطح ایمنی و اطمینان را برای شما در ${city} فراهم کند.`,
      icon: "🛡️",
      color: "indigo",
      stats: "بیمه کامل"
    }
  ];

  const reasons = customReasons || defaultReasons;

  const colorClasses = {
    blue: { bg: "bg-red-50", border: "border-blue-200", text: "text-blue-800", hover: "hover:border-blue-400" },
    green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700", hover: "hover:border-green-400" },
    yellow: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700", hover: "hover:border-yellow-400" },
    purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-600", hover: "hover:border-purple-400" },
    red: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", hover: "hover:border-red-400" },
    indigo: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-600", hover: "hover:border-indigo-400" }
  };
 
  return (
    <>
      <section className="py-14 md:py-16 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">

          {/* HEADER */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-5xl font-extrabold text-gray-900 mb-4">
              چرا <span className="text-blue-600">{nameSite}</span>
            </h2>
            <p className="text-sm md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              بهترین انتخاب برای خدمات امداد خودرو در <strong>{city}</strong>
            </p>
          </div>

          {/* SWIPER SLIDER */}
          <div className="relative group py-4">
            <Swiper
              dir="rtl"
              modules={[Autoplay, Navigation]}
              loop={true}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              navigation={{
                nextEl: '.why-next',
                prevEl: '.why-prev',
              }}
              breakpoints={{
                0: { slidesPerView: 1.2, spaceBetween: 16 }, // نمایش بهتر در موبایل
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
              className="px-2 pb-8"
            >
              {reasons.map((reason) => {
                const colors = colorClasses[reason.color] || colorClasses.blue;

                return (
                  <SwiperSlide key={reason.id} className="h-auto">
                    <article
                      onMouseEnter={() => setHoveredId(reason.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 md:p-8 border-2 ${colors.border} ${colors.hover} flex flex-col items-center text-center relative overflow-hidden group`}
                    >

                      {/* background blob */}
                      <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-gray-50 to-transparent rounded-full -mr-10 -mt-10 opacity-40 group-hover:scale-125 transition-transform duration-500"></div>

                      {/* stats tag */}
                      <div className={`absolute top-3 left-3 md:top-4 md:left-4 ${colors.bg} ${colors.text} text-[10px] md:text-xs font-bold px-2 md:px-3 py-1 rounded-full shadow-sm`}>
                        {reason.stats}
                      </div>

                      {/* icon */}
                      <div className={`text-4xl md:text-6xl mb-4 md:mb-6 p-4 md:p-5 ${colors.bg} rounded-full relative z-10 transition-transform duration-300 shadow-inner ${hoveredId === reason.id ? 'scale-110 rotate-6' : ''}`}>
                        {reason.icon}
                      </div>

                      {/* title */}
                      <h3 className="text-base md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 relative z-10 leading-snug">
                        {reason.title}
                      </h3>

                      {/* description */}
                      <p className="text-xs md:text-base text-gray-600 leading-relaxed relative z-10 flex-grow">
                        {reason.description}
                      </p>

                      {/* hover line indicator */}
                      <div className={`mt-5 w-12 md:w-16 h-1 ${colors.bg} rounded-full transition-all duration-300 ${hoveredId === reason.id ? 'w-full' : ''}`}></div>

                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Custom Navigation Arrows */}
            <button className="why-prev absolute top-1/2 -translate-y-1/2 right-0 md:right-[-20px] lg:right-[-40px] z-10 w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors cursor-pointer opacity-100 disabled:opacity-50 disabled:cursor-not-allowed">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
            
            <button className="why-next absolute top-1/2 -translate-y-1/2 left-0 md:left-[-20px] lg:left-[-40px] z-10 w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors cursor-pointer opacity-100 disabled:opacity-50 disabled:cursor-not-allowed">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          </div>

        </div>
      </section>

   
    </>
  );
}
