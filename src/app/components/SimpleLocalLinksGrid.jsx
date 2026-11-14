// src/components/SimpleLocalLinksGrid.jsx

import React from 'react';
import Link from 'next/link';

export default function SimpleLocalLinksGrid() {

  // ساختار داده‌ها را بر اساس ۴۰ لینک سئو-محور قبلی (در ۴ ستون) تعریف می‌کنیم.
  const linkGroups = [
    {
      title:  'امداد خودرو مراغه',
      links: [
        { name: 'امداد خودرو مراغه ۲۴ ساعته', href: '/emdad-khodro/hashtroud-24' },
        { name: 'یدک کش فوری در مراغه', href: '/yadak-kesh/hashtroud-fori' },
        { name: 'حمل خودرو با کفی در مراغه', href: '/khodrobar/kafi-hashtroud' },
        { name: 'مکانیک سیار شبانه روزی مراغه', href: '/mechanic/shabaneh-hashtroud' },
        { name: 'شماره امداد خودرو مراغه', href: '/contact/emdad-hashtroud-tel' },
        { name: 'تعمیرات جلوبندی سیار مراغه', href: '/mechanic/jelobandi-hashtroud' },
        { name: 'بهترین امداد خودرو مراغه', href: '/about/behtarin-emdad-hashtroud' },
        { name: 'امداد خودرو مراغه', href: '/yadak-kesh/jerthaghil-hashtroud' },
        { name: 'بکسل خودرو شبانه روزی مراغه', href: '/emdad-khodro/boxel-hashtroud' },
        { name: 'خودروبر ارزان در مراغه', href: '/khodrobar/arzan-hashtroud' },
      ]
    },
    {
      title:  "امداد خودرو مراغه 24 ساعته",
      links: [
        { name: 'امداد باتری در مراغه', href: '/emdad-battery/hashtroud-battery' },
        { name: 'تعویض باتری سیار مراغه', href: '/emdad-battery/taviz-dar-mahal' },
        { name: 'سوخت رسانی سیار مراغه', href: '/emdad-sayyar/sokht-resani' },
        { name: 'پنچرگیری سیار مراغه', href: '/emdad-sayyar/panchergiri-fori' },
        { name: 'باز کردن قفل خودرو مراغه', href: '/emdad-sayyar/ghofl-khodro' },
        { name: 'دیاگ و عیب یابی سیار مراغه', href: '/mechanic/diag-hashtroud' },
        { name: 'لوازم یدکی سیار مراغه', href: '/yadaki/lavazem-sayyar' },
        { name: 'تنظیم موتور سیار مراغه', href: '/mechanic/tanzim-motor' },
        { name: 'یدک کش نیسان چرخگیر مراغه', href: '/yadak-kesh/nissan-charkhgir' },
        { name: 'امداد خودرو برای تصادف در مراغه', href: '/emdad-khodro/tasadof-hashtroud' },
      ]
    },
    {
      title:   "شماره امداد خودرو مراغه ",
      links: [
        { name: 'هزینه یدک کش در مراغه ۱۴۰۵', href: '/price/yadak-kesh-hashtroud' },
        { name: 'نرخ خودروبر کفی در مراغه', href: '/price/khodrobar-kafi-hashtroud' },
        { name: 'عوامل موثر بر قیمت امداد خودرو', href: '/price/avamel-moaser' },
        { name: 'راهنمای انتخاب یدک کش مطمئن', href: '/blog/rahnama-yadak-kesh' },
        { name: 'خدمات امداد خودرو شب عید مراغه', href: '/blog/emdad-shab-eyd' },
        { name: 'نحوه بکسل کردن خودرو ایمن', href: '/blog/how-to-boxel' },
        { name: 'خدمات امداد خودرو دولتی مراغه', href: '/emdad-khodro/dolati-hashtroud' },
        { name: 'تفاوت یدک کش و خودروبر کفی', href: '/blog/tafavot-yadak-khodrobar' },
        { name: 'مدارک لازم برای حمل خودرو', href: '/blog/madarek-haml-khodro' },
        { name: 'ضمانت خدمات امداد خودرو مراغه', href: '/about/zemanat-hashtroud' },
      ]
    },
    {
      title: "امداد خودرو مراغه مراغه",
      links: [
        { name: 'یدک کش پراید در مراغه', href: '/yadak-kesh/pride-hashtroud' },
        { name: 'امداد خودرو پژو ۲۰۶ در مراغه', href: '/emdad-khodro/peugeot206' },
        { name: 'مکانیک سیار خودروهای خارجی مراغه', href: '/mechanic/khareji-hashtroud' },
        { name: 'یدک کش خودروهای لوکس در مراغه', href: '/yadak-kesh/lux-cars' },
        { name: 'امداد خودرو سمند و دنا در مراغه', href: '/emdad-khodro/samand-dena' },
        { name: 'تعمیرات در محل ماشین‌های شاسی بلند', href: '/mechanic/shasi-boland' },
        { name: 'امداد خودرو تیبا و ساینا در مراغه', href: '/emdad-khodro/tiba-sayna' },
        { name: 'یدک کش نیسان وانت در مراغه', href: '/yadak-kesh/nissan-vanet' },
        { name: 'امداد باتری ماشین سنگین مراغه', href: '/emdad-battery/sangin-hashtroud' },
        { name: 'امداد خودرو برای رانا در مراغه', href: '/emdad-khodro/rana-hashtroud' },
      ]
    },
  ];

  return (
    <section className="py-10 bg-gray-50 dark:bg-gray-900 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* H2 برای سئو: بسیار مهم است */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
           لیست خدمات تخصصی و کلمات کلیدی امداد خودرو مراغه
        </h2>

        {/* ------------------- شبکه ۴ ستونی (در دسکتاپ) ------------------- */}
        {/* از grid-cols-5 در دسکتاپ به grid-cols-4 تغییر دادیم تا لینک‌ها ۱۰ تایی در هر ستون جا شوند */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          
          {linkGroups.map((group, index) => (
            <div key={index} className="space-y-3">
              {/* عنوان ستون (H3) */}
              <h3 className="text-lg font-bold text-gray-800 dark:text-white border-b-2 border-emdad-yellow pb-2">
                {group.title}
              </h3>
              
              {/* لیست لینک‌های ساده */}
              <ul className="space-y-1">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      href={link.href} 
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 transition-colors block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}