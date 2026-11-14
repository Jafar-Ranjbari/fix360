import Link from 'next/link';
import { servicesData } from '../data/services';

export default function ServicesGrid({ city }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6" dir="ltr">
      {servicesData.map((service) => (
        <Link
          key={service.id}
          rel="canonical"
          href={service.link}
          title={`${service.title}${city ? ` — ${city}` : ''}`}
          className="group relative bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 p-4 md:p-6 flex flex-col items-center h-full overflow-hidden border border-gray-50"
        >
          <div className="w-14 h-14 md:w-20 md:h-20 flex items-center justify-center bg-gray-50 group-hover:bg-blue-50 rounded-[18px] md:rounded-2xl transition-colors duration-300 mb-3 md:mb-5">
            <span className="text-3xl md:text-5xl group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </span>
          </div>

          <h3 className="text-sm md:text-lg font-bold text-gray-800 text-center group-hover:text-blue-600 transition-colors mb-2">
            {service.title}
          </h3>

          <p className="text-[11px] md:text-sm text-gray-500 text-center leading-relaxed line-clamp-2 mb-4 md:mb-6">
            {service.description}
          </p>

          <div className="mt-auto w-full">
            <div className="w-full text-white text-xs md:text-sm py-2.5 md:py-3 rounded-xl font-semibold flex items-center justify-center gap-2 bg-lime-600 transition-all duration-300">
              <span>Katso tiedot</span>
              <span>→</span>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-lime-300 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>
      ))}
    </div>
  );
}
