// components/InternalLinks.jsx
export default function InternalLinks({ currentPage }) {
  const links = {
    services: [
      { title: "یدک‌کش مراغه", url: "/services/tow-truck", keywords: "یدک کش، امداد خودرو" },
      { title: "خودروبر لوکس", url: "/services/car-carrier", keywords: "خودروبر، حمل خودرو" },
      { title: "مکانیک سیار", url: "/services/mobile-mechanic", keywords: "تعمیرات سیار" },
      { title: "باتری‌سازی سیار", url: "/services/battery", keywords: "باتری سازی" }
    ],
    cities: [
      { title: "امداد خودرو مراغه", url: "/cities/miyaneh" },
      { title: "یدک‌کش بستان‌آباد", url: "/cities/bostanabad" },
      { title: "خودروبر تبریز", url: "/cities/tabriz" }
    ],
    content: [
      { title: "قیمت یدک‌کش", url: "/pricing" },
      { title: "نظرات مشتریان", url: "/testimonials" },
      { title: "سوالات متداول", url: "/faq" },
      { title: "تماس با ما", url: "/contact" },
      { title: "درباره ما", url: "/about" },
      { title: "بلاگ", url: "/blog" }
    ]
  };

  return (
    <nav className="bg-gray-50 py-8 border-t border-gray-200" aria-label="لینک‌های مرتبط">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* خدمات */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">خدمات ما</h3>
            <ul className="space-y-2">
              {links.services.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.url}
                    className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                    title={link.keywords}
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* شهرها */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">شهرهای تحت پوشش</h3>
            <ul className="space-y-2">
              {links.cities.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.url}
                    className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* محتوا */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">اطلاعات بیشتر</h3>
            <ul className="space-y-2">
              {links.content.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.url}
                    className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
