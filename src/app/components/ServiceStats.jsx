 import React from "react";

const Icons = {
  satisfaction: (
    <svg className="w-8 h-8 mb-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.514" />
    </svg>
  ),
  time: (
    <svg className="w-8 h-8 mb-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  247: (
    <svg className="w-8 h-8 mb-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  )
};

const ServiceStats = ({ 
  cityName = "مراغه", 
  serviceName = "امداد خودرو", 
}) => {
  const statsData = [
    { id: 1, value: "۹۸٪", label: "رضایت مشتریان", icon: Icons.satisfaction },
    { id: 2, value: "زیر ۳۰ دقیقه", label: "میانگین رسیدن به محل", icon: Icons.time },
    { id: 3, value: "۲۴/۷", label: "پشتیبانی شبانه‌روزی", icon: Icons["247"] },
  ];

  const chartData = [
    { year: "۱۴۰۲", height: "h-16", value: "۸۵۰" },
    { year: "۱۴۰۳", height: "h-24", value: "۱۲۰۰" },
    { year: "۱۴۰۴", height: "h-32", value: "۱۶۵۰" },
    { year: "۱۴۰۵", height: "h-40", value: "۲۱۰۰+" },
  ];

  return (
    <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 my-12 shadow-sm">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2 text-right">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            عملکرد {serviceName} در {cityName}
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            تیم ما با سال‌ها تجربه در زمینه {serviceName} در محدوده {cityName}، همواره تلاش کرده است تا سریع‌ترین و مطمئن‌ترین خدمات را به شما ارائه دهد. روند رشد ما نشان‌دهنده اعتماد شماست.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {statsData.map((stat) => (
              <div key={stat.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                {stat.icon}
                <div className="text-xl font-bold text-slate-800 mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div><div className="lg:w-1/2 w-full bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-700 mb-6 text-center">
            رشد تعداد امدادرسانی موفق (۱۴۰۲ - ۱۴۰۵)
          </h3>
          <div className="h-48 flex items-end justify-between gap-2 md:gap-4 px-2 md:px-8">
            {chartData.map((item, index) => (
              <div key={index} className="flex flex-col items-center w-full group">
                <span className="text-xs font-bold text-blue-600 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.value}
                </span>
                <div className={`w-full max-w-[40px] bg-green-100 group-hover:bg-green-500 rounded-t-md transition-all duration-500 ${item.height}`}></div>
                <span className="text-xs text-slate-500 mt-3">{item.year}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceStats;
