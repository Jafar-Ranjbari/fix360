 // /app/sitemap.js 
// (بدون نیاز به import کردن blogData، چون از آن استفاده نمی‌شود)

// تاریخ آخرین به‌روزرسانی محتوای ثابت
const STATIC_LASTMOD = new Date().toISOString().split('T')[0];

export default function sitemap() {

  // ۱. صفحات خدمات (بقیه موارد شما)
  const serviceRoutes = [
      'emdad-hashtrood-24h',
      'yadak-hashtrood',
      'kafi-hashtrood',
      'makanik-siar-hashtrood',
      'jelobandi-hashtrood',
      'best-emdad-hashtrood', 
      'jerasghil-hashtrood',
      'beksel-hashtrood',
      'khodrobar-arzan-hashtrood',
      'battery-hashtrood',
      'fuel-hashtrood',
      'panchar-hashtrood',
      'ghofl-hashtrood',
      'diag-hashtrood',
      'yadaki-hashtrood',
      'nisan-hashtrood',
      'tasadof-hashtrood',
      'samand-hashtrood',
      'peugeot-hashtrood',
      'emdad-bostan',
      // ... سایر موارد
  ].map((slug) => ({
    url: `https://www.emdadkhodromaragheh.ir.ir/services/${slug}`,
    lastmod: STATIC_LASTMOD,
    changefreq: 'weekly',
    priority: 0.9,
  }));
  
  // ۲. تعریف صفحات ثابت
  const staticRoutes = [
    {
      url: 'https://www.emdadkhodromaragheh.ir.ir',
      lastmod: STATIC_LASTMOD,
      changefreq: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://www.emdadkhodromaragheh.ir.ir/about',
      lastmod: STATIC_LASTMOD,
      changefreq: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.emdadkhodromaragheh.ir.ir/contact',
      lastmod: STATIC_LASTMOD,
      changefreq: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.emdadkhodromaragheh.ir.ir/services',
      lastmod: STATIC_LASTMOD,
      changefreq: 'weekly',
      priority: 0.9,
    },
    // **فقط صفحه اصلی بلاگ باقی می‌ماند:**
    {
      url: 'https://www.emdadkhodromaragheh.ir.ir/blog',
      lastmod: STATIC_LASTMOD,
      changefreq: 'weekly', // چون لیست مقالات تغییر می‌کند
      priority: 0.9,
    },
  ];

  // ادغام صفحات ثابت و خدمات 
  return [
    ...staticRoutes,
    ...serviceRoutes,
  ];
  
  // ⛔️ نکته: بخش blogRoutes که مقالات تکی را ایجاد می‌کرد، حذف شد.
}