 // app/components/InternalLinks.jsx
import React from "react";
import Link from "next/link";

const servicesData = [
  { title: "خودروبر مراغه", link: "/services/khorobar-hashtrood", category: "hashtrood" },
  { title: "امداد خودرو ۲۴ ساعته", link: "/services/emdad-hashtrood-24h", category: "hashtrood" },
  { title: "یدک کش فوری", link: "/services/yadak-hashtrood", category: "hashtrood" },
  { title: "مکانیک سیار شبانه‌روزی", link: "/services/makanik-siar-hashtrood", category: "hashtrood" },
  { title: "امداد باتری", link: "/services/battery-hashtrood", category: "hashtrood" },
  { title: "سوخت‌رسانی سیار", link: "/services/fuel-hashtrood", category: "hashtrood" },
  { title: "پنچرگیری سیار", link: "/services/panchar-hashtrood", category: "hashtrood" },
  { title: "باز کردن قفل خودرو", link: "/services/ghofl-hashtrood", category: "hashtrood" },
  { title: "امداد خودرو مراغه", link: "/services/emdad-miyaneh", category: "miyaneh" },
  { title: "امداد خودرو بستان‌آباد", link: "/services/emdad-bostan", category: "bostan" },
  { title: "امداد خودرو تبریز", link: "/services/emdad-tabriz", category: "tabriz" },
  { title: "امداد خودرو سرچم", link: "/services/emdad-sarcham", category: "sarcham" },
];

const InternalLinks = ({ currentPath, category, maxLinks = 8 }) => {
  const relatedLinks = servicesData.filter(
    (item) => item.category === category && item.link !== currentPath
  );
  
  const otherLinks = servicesData.filter(
    (item) => item.category !== category && item.link !== currentPath
  );
  
  const displayLinks = [...relatedLinks, ...otherLinks].slice(0, maxLinks);

  if (displayLinks.length === 0) return null;

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": displayLinks.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://yourwebsite.com${item.link}`, // دامنه سایت خود را جایگزین کنید
      "name": item.title
    }))
  };

  return (
    <>
      <nav 
        className="bg-white border border-gray-200 rounded-2xl p-5 md:p-8 my-10 shadow-sm"
        aria-label="دسترسی سریع به سایر خدمات"
        itemScope 
        itemType="https://schema.org/SiteNavigationElement"
      >
        {/* بخش عنوان و توضیحات برای راهنمایی کاربر */}
        <div className="mb-8 border-b border-gray-100 pb-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-50 p-2.5 rounded-xl">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h3 className="font-bold text-xl md:text-2xl text-gray-800 m-0">
              دسترسی سریع به سایر صفحات
            </h3>
          </div>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed mr-14">
            برای مشاهده سایر خدمات امداد خودرو و مناطق تحت پوشش، می‌توانید از لینک‌های مرتبط زیر استفاده کنید:
          </p>
        </div>

        {/* لیست لینک‌ها به صورت گرید ریسپانسیو */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {displayLinks.map((item, i) => (
            <li key={i} className="group">
              <Link
                href={item.link}
                className="flex flex-col justify-center h-full p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-green-600 hover:border-blue-600 hover:shadow-md transition-all duration-300"
                title={`مشاهده صفحه ${item.title}`}
                itemProp="url"
              >
                <div className="flex items-center justify-between w-full">
                  <span 
                    className="text-gray-700 group-hover:text-white font-semibold text-sm md:text-base transition-colors duration-300 ml-2"
                    itemProp="name"
                  >
                    {item.title}
                  </span>
                  <div className="flex-shrink-0 bg-white group-hover:bg-green-500 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm">
                    <svg className="w-4 h-4 text-blue-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
    </>
  );
};

export default InternalLinks;
